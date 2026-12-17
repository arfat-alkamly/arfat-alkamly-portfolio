import assert from 'node:assert/strict';

const base=process.env.SECURITY_SMOKE_URL||'http://127.0.0.1:3100';

async function request(path,init){
 const response=await fetch(new URL(path,base),{...init,signal:AbortSignal.timeout(10000)});
 return response;
}

const page=await request('/ar');
assert.equal(page.status,200,'Arabic home route must return HTTP 200');
const html=await page.text();
const csp=page.headers.get('content-security-policy')||'';
assert.match(csp,/script-src[^;]*'nonce-[^']+'/,'CSP must include a per-request script nonce');
assert.match(csp,/object-src 'none'/,'CSP must block plugin objects');
assert.match(csp,/frame-ancestors 'none'/,'CSP must prevent framing');
assert.doesNotMatch(csp,/'unsafe-eval'/,'CSP must not enable unsafe-eval');
assert.equal(page.headers.get('x-powered-by'),null,'X-Powered-By must be disabled');
for(const header of ['strict-transport-security','x-content-type-options','x-frame-options','referrer-policy','permissions-policy']){
 assert.ok(page.headers.get(header),`Missing security header: ${header}`);
}
const scripts=[...html.matchAll(/<script\\b([^>]*)>/gi)];
assert.ok(scripts.length>0,'Expected Next.js script elements in rendered HTML');
for(const script of scripts){
 assert.match(script[1],/\\bnonce=(["'])[^"']+\\1/i,'Every rendered script must carry a CSP nonce');
}
assert.match(page.headers.get('set-cookie')||'',/portfolio-locale=.*Secure/i,'Production locale cookie must be Secure');

const session=await request('/api/auth/session');
assert.equal(session.status,200,'Session status endpoint must be available');
assert.match(session.headers.get('cache-control')||'',/no-store/i,'Session response must not be cached');
const sessionBody=await session.json();
assert.equal(sessionBody.authenticated,false,'Unauthenticated smoke-test session should be anonymous');

const rejectedLogout=await request('/api/auth/session',{method:'DELETE'});
assert.equal(rejectedLogout.status,403,'Logout must reject a request without a same-origin Origin header');

const rejectedContact=await request('/api/contact',{method:'POST'});
assert.equal(rejectedContact.status,403,'Contact API must reject a request without a same-origin Origin header');

console.log('Security smoke tests passed: CSP nonce, headers, locale cookie, session cache, and CSRF rejection.');
