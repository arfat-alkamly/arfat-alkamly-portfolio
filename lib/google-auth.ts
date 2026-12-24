import {createHmac,createHash,randomBytes,createPublicKey,timingSafeEqual,verify as verifySignature} from 'node:crypto';
import {cookies} from 'next/headers';
import {siteUrl} from '@/lib/site';
import {NextRequest,NextResponse} from 'next/server';
const b64=(v:Buffer|string)=>Buffer.from(v).toString('base64url');
const secret=()=>process.env.AUTH_SESSION_SECRET||'';
const GOOGLE_CALLBACK_PATH='/api/auth/google/callback';
export function configuredGoogleRedirectUri(){
 const raw=process.env.GOOGLE_REDIRECT_URI;
 if(!raw)return null;
 try{
  const callback=new URL(raw);
  if(callback.pathname!==GOOGLE_CALLBACK_PATH||callback.search||callback.hash||callback.username||callback.password)return null;
  if(process.env.NODE_ENV==='production'){
   const canonical=new URL(siteUrl);
   if(callback.protocol!=='https:'||callback.origin!==canonical.origin)return null;
  }else{
   const local=callback.protocol==='http:'&&['localhost','127.0.0.1','[::1]'].includes(callback.hostname);
   if(callback.protocol!=='https:'&&!local)return null;
  }
  return callback.toString();
 }catch{return null;}
}
export const sha=(v:string)=>createHash('sha256').update(v).digest('base64url');
export const randomToken=(n=32)=>randomBytes(n).toString('base64url');
export const authCookieName=(name:string)=>process.env.NODE_ENV==='production'?'__Host-'+name:name;
export async function redis(command:string[]){
 const endpoint=process.env.UPSTASH_REDIS_REST_URL,token=process.env.UPSTASH_REDIS_REST_TOKEN;
 if(!endpoint||!token)throw new Error('خدمة الحماية غير مهيأة.');
 const url=new URL(endpoint);
 if(url.protocol!=='https:'||url.username||url.password)throw new Error('عنوان مخزن الحماية غير آمن.');
 const r=await fetch(url,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(command),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(5000)});
 if(!r.ok)throw new Error('تعذر الوصول إلى مخزن الحماية.');
 const d=await r.json();if(d.error)throw new Error('تعذر تنفيذ عملية الحماية.');return d.result as unknown;
}
export async function rate(key:string,limit:number,seconds:number){
 const script="local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]); end; return n";
 const result=await redis(['EVAL',script,'1',key,String(seconds)]);
 let n:number;
 if(typeof result==='number')n=result;
 else if(typeof result==='string'&&/^[1-9][0-9]*$/.test(result))n=Number(result);
 else throw new Error('استجابة حد الطلبات غير صالحة.');
 if(!Number.isSafeInteger(n)||n<1)throw new Error('استجابة حد الطلبات غير صالحة.');
 return n<=limit;
}
export async function setSession(email:string,name:string){
 const s=secret();if(s.length<32)throw new Error('AUTH_SESSION_SECRET غير مضبوط أو قصير.');
 const payload=b64(JSON.stringify({email,name,exp:Math.floor(Date.now()/1000)+1800}));
 const sig=createHmac('sha256',s).update(payload).digest('base64url');
 const jar=await cookies();jar.set(authCookieName('contact_session'),payload+'.'+sig,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:1800});
}
export async function getSession(){
 const raw=(await cookies()).get(authCookieName('contact_session'))?.value,s=secret();
 if(!raw||raw.length>4096||s.length<32)return null;
 const parts=raw.split('.');
 if(parts.length!==2||!parts[0]||!parts[1])return null;
 const [payload,sig]=parts;
 const expected=createHmac('sha256',s).update(payload).digest();
 const actual=Buffer.from(sig,'base64url');
 if(actual.length!==expected.length||!timingSafeEqual(expected,actual))return null;
 try{
  const p=JSON.parse(Buffer.from(payload,'base64url').toString());
  const now=Math.floor(Date.now()/1000);
  if(!p||typeof p!=='object'||Array.isArray(p)
   ||typeof p.email!=='string'||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)
   ||typeof p.name!=='string'
   ||!Number.isSafeInteger(p.exp)||p.exp<=now||p.exp-now>1800)return null;
  return {email:p.email.toLowerCase(),name:p.name};
 }catch{return null;}
}
export async function verifyGoogleIdToken(token:string,expectedNonce:string){
 const parts=token.split('.');if(parts.length!==3)throw new Error('رمز Google غير صالح.');
 const header=JSON.parse(Buffer.from(parts[0],'base64url').toString()),claims=JSON.parse(Buffer.from(parts[1],'base64url').toString());
 if(header.alg!=='RS256'||typeof header.kid!=='string')throw new Error('توقيع Google غير مدعوم.');
 const response=await fetch('https://www.googleapis.com/oauth2/v3/certs',{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(8000)});if(!response.ok)throw new Error('تعذر التحقق من توقيع Google.');
 const jwks=await response.json(),jwk=jwks.keys?.find((k:any)=>k.kid===header.kid&&k.kty==='RSA');if(!jwk)throw new Error('مفتاح توقيع Google غير موجود.');
 const key=createPublicKey({key:jwk,format:'jwk'});
 const valid=verifySignature('RSA-SHA256',Buffer.from(parts[0]+'.'+parts[1]),key,Buffer.from(parts[2],'base64url'));
 const aud=process.env.GOOGLE_CLIENT_ID,now=Math.floor(Date.now()/1000);
 const validClaims=typeof claims.iss==='string'&&['https://accounts.google.com','accounts.google.com'].includes(claims.iss)
  &&claims.aud===aud&&(!claims.azp||claims.azp===aud)
  &&typeof claims.sub==='string'&&claims.sub.length>0
  &&Number.isSafeInteger(claims.exp)&&claims.exp>now
  &&Number.isSafeInteger(claims.iat)&&claims.iat<=now+60
  &&(!('nbf' in claims)||(Number.isSafeInteger(claims.nbf)&&claims.nbf<=now))
  &&typeof claims.nonce==='string'&&claims.nonce===expectedNonce
  &&claims.email_verified===true&&typeof claims.email==='string'&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(claims.email);
 if(!valid||!aud||!validClaims)throw new Error('تعذر إثبات ملكية حساب Google.');
 return {email:claims.email.toLowerCase(),name:typeof claims.name==='string'?claims.name:''};
}
export function sameOrigin(req:NextRequest){
 const origin=req.headers.get('origin'),host=req.headers.get('host');
 if(!origin||!host)return false;
 try{const parsed=new URL(origin),local=process.env.NODE_ENV!=='production'&&['localhost','127.0.0.1','[::1]'].includes(parsed.hostname);return (parsed.protocol==='https:'||(local&&parsed.protocol==='http:'))&&parsed.host.toLowerCase()===host.toLowerCase();}catch{return false;}
}
export function fail(message:string,status=400){return NextResponse.json({error:message},{status});}
