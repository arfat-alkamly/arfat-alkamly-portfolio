import assert from 'node:assert/strict';

const base = process.env.SECURITY_SMOKE_URL || 'http://127.0.0.1:3100';

async function request(path, init) {
  return fetch(new URL(path, base), {
    ...init,
    signal: AbortSignal.timeout(30000),
  });
}

function pass(message) {
  console.log('PASS: ' + message);
}


async function assertSeoRoute(path, label) {
  console.log('Checking ' + label + ': ' + path);
  const response = await request(path);
  assert.equal(response.status, 200, label + ' must return HTTP 200');
  const html = await response.text();
  const canonical = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i);
  assert.ok(canonical, label + ' must expose a canonical URL');
  assert.equal(new URL(canonical[1], base).pathname, path, label + ' canonical URL must match its localized route');
  assert.match(html, /property="og:title"/i, label + ' must expose Open Graph title');
  assert.match(html, /property="og:url"/i, label + ' must expose Open Graph URL');
  assert.match(html, /property="og:image"/i, label + ' must expose Open Graph image');
  assert.match(html, /name="twitter:card"/i, label + ' must expose Twitter card metadata');
  assert.match(html, /name="twitter:image"/i, label + ' must expose Twitter image');
  pass(label + ' canonical and social metadata');
}

try {
  console.log('Security smoke target: ' + base);

  const root = await fetch(new URL('/', base), {
    redirect: 'manual',
    signal: AbortSignal.timeout(10000),
  });
  assert.equal(root.status, 308, 'Root URL must redirect permanently to Arabic');
  assert.equal(new URL(root.headers.get('location') || '/', base).pathname, '/ar', 'Root redirect target must be /ar');
  pass('canonical root redirect to /ar');

  const llms = await request('/llms.txt');
  assert.equal(llms.status, 200, 'llms.txt must be available');
  assert.match(llms.headers.get('content-type') || '', /text\/plain/i, 'llms.txt must use a plain-text content type');
  const llmsBody = await llms.text();
  assert.match(llmsBody, /Arfat Alkamli/i, 'llms.txt must identify the site');
  pass('llms.txt discovery endpoint');

  const robots = await request('/robots.txt');
  assert.equal(robots.status, 200, 'robots.txt must be available');
  const robotsBody = await robots.text();
  assert.match(robotsBody, /Sitemap:\s*https:\/\/arfat-phi\.vercel\.app\/sitemap\.xml/i, 'robots.txt must advertise the XML sitemap');
  pass('robots.txt sitemap discovery');

  const sitemap = await request('/sitemap.xml');
  assert.equal(sitemap.status, 200, 'XML sitemap must be available');
  assert.match(sitemap.headers.get('content-type') || '', /xml/i, 'Sitemap must use an XML content type');
  const sitemapBody = await sitemap.text();
  for (const route of [
    'https://arfat-phi.vercel.app/ar',
    'https://arfat-phi.vercel.app/en',
    'https://arfat-phi.vercel.app/ar/projects/aegis-titan',
    'https://arfat-phi.vercel.app/en/credentials/network-defense',
    'https://arfat-phi.vercel.app/ar/organizations/edunivora',
  ]) {
    assert.ok(sitemapBody.includes(route), 'Sitemap must include ' + route);
  }
  assert.match(sitemapBody, /x-default/i, 'Sitemap must include x-default language alternates');
  const sitemapLocations = [...sitemapBody.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((match) => match[1]);
  const socialImagePaths = new Set();
  assert.ok(sitemapLocations.length >= 70, 'Sitemap should contain the expected public route inventory');
  for (let index = 0; index < sitemapLocations.length; index += 8) {
    const batch = sitemapLocations.slice(index, index + 8);
    const results = await Promise.all(batch.map(async (location) => {
      const pathname = new URL(location).pathname;
      const response = await request(pathname);
      const html = response.status === 200 ? await response.text() : '';
      const canonical = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i);
      if (response.status === 200) {
        assert.ok(canonical, 'Sitemap route must expose canonical metadata: ' + pathname);
        assert.equal(new URL(canonical[1], base).pathname, pathname, 'Canonical URL must match sitemap route: ' + pathname);
        const expectedLocale = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ar';
        const htmlLang = html.match(/<html[^>]+lang="([^"]+)"/i);
        const htmlDir = html.match(/<html[^>]+dir="([^"]+)"/i);
        assert.ok(htmlLang, 'HTML lang attribute missing: ' + pathname);
        assert.ok(htmlDir, 'HTML dir attribute missing: ' + pathname);
        assert.equal(htmlLang[1], expectedLocale, 'HTML lang must match localized route: ' + pathname);
        assert.equal(htmlDir[1], expectedLocale === 'ar' ? 'rtl' : 'ltr', 'HTML direction must match localized route: ' + pathname);
        assert.match(html, /hrefLang="ar"/i, 'Arabic language alternate missing: ' + pathname);
        assert.match(html, /hrefLang="en"/i, 'English language alternate missing: ' + pathname);
        assert.match(html, /hrefLang="x-default"/i, 'x-default language alternate missing: ' + pathname);
        const ogUrl = html.match(/<meta[^>]+property="og:url"[^>]+content="([^"]+)"/i);
        assert.ok(ogUrl, 'Open Graph URL missing: ' + pathname);
        assert.equal(new URL(ogUrl[1], base).pathname, pathname, 'Open Graph URL must match sitemap route: ' + pathname);
        assert.match(html, /property="og:title"/i, 'Open Graph title missing: ' + pathname);
        assert.match(html, /property="og:description"/i, 'Open Graph description missing: ' + pathname);
        const ogImage = html.match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/i);
        assert.ok(ogImage, 'Open Graph image missing: ' + pathname);
        socialImagePaths.add(new URL(ogImage[1], base).pathname);
        assert.match(html, /name="twitter:card"/i, 'Twitter card missing: ' + pathname);
        assert.match(html, /name="twitter:title"/i, 'Twitter title missing: ' + pathname);
        assert.match(html, /name="twitter:description"/i, 'Twitter description missing: ' + pathname);
        assert.match(html, /name="twitter:image"/i, 'Twitter image missing: ' + pathname);
      }
      return { pathname, status: response.status };
    }));
    for (const result of results) {
      assert.equal(result.status, 200, 'Sitemap route must return HTTP 200: ' + result.pathname);
    }
  }
  pass('all ' + sitemapLocations.length + ' sitemap routes return HTTP 200 with matching canonical and social metadata');
  for (const imagePath of socialImagePaths) {
    const imageResponse = await request(imagePath);
    assert.equal(imageResponse.status, 200, 'Social preview image must return HTTP 200: ' + imagePath);
    assert.match(imageResponse.headers.get('content-type') || '', /^image\//i, 'Social preview must return an image content type: ' + imagePath);
  }
  pass('all ' + socialImagePaths.size + ' unique Open Graph image assets return HTTP 200');
  pass('localized XML sitemap routes and language alternates');

  const page = await request('/ar');
  console.log('GET /ar -> ' + page.status);
  assert.equal(page.status, 200, 'Arabic home route must return HTTP 200');
  const html = await page.text();
  assert.match(html, /<link[^>]+rel="canonical"[^>]+href="[^"]*\/ar"/i, 'Arabic page must expose its canonical URL');
  assert.match(html, /property="og:title"/i, 'Arabic page must expose Open Graph title');
  assert.match(html, /property="og:url"/i, 'Arabic page must expose Open Graph URL');
  assert.match(html, /property="og:image"/i, 'Arabic page must expose an Open Graph image');
  assert.match(html, /name="twitter:card"/i, 'Arabic page must expose Twitter card metadata');
  assert.match(html, /name="twitter:image"/i, 'Arabic page must expose a Twitter image');
  const csp = page.headers.get('content-security-policy') || '';
  assert.match(csp, /script-src[^;]*'nonce-[^']+'/, 'CSP must include a per-request script nonce');
  assert.match(csp, /object-src 'none'/, 'CSP must block plugin objects');
  assert.match(csp, /frame-ancestors 'none'/, 'CSP must prevent framing');
  assert.doesNotMatch(csp, /'unsafe-eval'/, 'CSP must not enable unsafe-eval');
  pass('CSP directives');

  assert.equal(page.headers.get('x-powered-by'), null, 'X-Powered-By must be disabled');
  for (const header of [
    'strict-transport-security',
    'x-content-type-options',
    'x-frame-options',
    'referrer-policy',
    'permissions-policy',
  ]) {
    assert.ok(page.headers.get(header), 'Missing security header: ' + header);
  }
  pass('baseline security response headers');

  const scripts = [...html.matchAll(/<script\b([^>]*)>/gi)];
  assert.ok(scripts.length > 0, 'Expected Next.js script elements in rendered HTML');
  for (let index = 0; index < scripts.length; index += 1) {
    assert.match(
      scripts[index][1],
      /\bnonce=(["'])[^"']+\1/i,
      'Rendered script ' + (index + 1) + ' must carry a CSP nonce: ' + scripts[index][0].slice(0, 180),
    );
  }
  pass('CSP nonce on all ' + scripts.length + ' rendered script elements');

  const setCookies = typeof page.headers.getSetCookie === 'function'
    ? page.headers.getSetCookie()
    : [page.headers.get('set-cookie') || ''];
  const localeCookie = setCookies.find((cookie) => /(?:^|,\s*)portfolio-locale=/i.test(cookie)) || '';
  assert.match(localeCookie, /\bSecure\b/i, 'Production locale cookie must be Secure');
  pass('production Secure locale cookie');

  const englishPage = await request('/en');
  assert.equal(englishPage.status, 200, 'English home route must return HTTP 200');
  const englishHtml = await englishPage.text();
  assert.match(englishHtml, /<link[^>]+rel="canonical"[^>]+href="[^"]*\/en"/i, 'English page must expose its canonical URL');
  assert.match(englishHtml, /property="og:title"/i, 'English page must expose Open Graph title');
  assert.match(englishHtml, /property="og:url"/i, 'English page must expose Open Graph URL');
  assert.match(englishHtml, /property="og:image"/i, 'English page must expose an Open Graph image');
  assert.match(englishHtml, /name="twitter:card"/i, 'English page must expose Twitter card metadata');
  assert.match(englishHtml, /name="twitter:image"/i, 'English page must expose a Twitter image');
  const englishCsp = englishPage.headers.get('content-security-policy') || '';
  assert.match(englishCsp, /script-src[^;]*'nonce-[^']+'/, 'English route must include a CSP nonce');
  const nonceAr = csp.match(/'nonce-([^']+)'/)?.[1];
  const nonceEn = englishCsp.match(/'nonce-([^']+)'/)?.[1];
  assert.ok(nonceAr && nonceEn && nonceAr !== nonceEn, 'Each response must receive a fresh CSP nonce');
  pass('English route and per-response nonce rotation');

  await assertSeoRoute('/ar/projects/aegis-titan', 'Arabic project detail');
  await assertSeoRoute('/en/projects/aegis-titan', 'English project detail');
  await assertSeoRoute('/ar/credentials/network-defense', 'Arabic credential detail');
  await assertSeoRoute('/en/credentials/network-defense', 'English credential detail');
  await assertSeoRoute('/ar/organizations/edunivora', 'Arabic organization profile');
  await assertSeoRoute('/en/organizations/edunivora', 'English organization profile');

  const session = await request('/api/auth/session');
  console.log('GET /api/auth/session -> ' + session.status);
  assert.equal(session.status, 200, 'Session status endpoint must be available');
  assert.match(
    session.headers.get('cache-control') || '',
    /no-store/i,
    'Session response must not be cached',
  );
  const sessionBody = await session.json();
  assert.equal(sessionBody.authenticated, false, 'Unauthenticated smoke-test session should be anonymous');
  pass('session endpoint and no-store behavior');

  const rejectedLogout = await request('/api/auth/session', { method: 'DELETE' });
  assert.equal(rejectedLogout.status, 403, 'Logout must reject a request without a same-origin Origin header');
  pass('same-origin protection on logout');

  const rejectedContact = await request('/api/contact', { method: 'POST' });
  assert.equal(rejectedContact.status, 403, 'Contact API must reject a request without a same-origin Origin header');
  pass('same-origin protection on contact API');

  console.log('Security smoke tests passed.');
  process.exit(0);
} catch (error) {
  console.error('Security smoke test failed:', error);
  process.exit(1);
}
