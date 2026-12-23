import {NextRequest,NextResponse} from 'next/server';

const LOCALES=['ar','en'] as const;
type Locale=(typeof LOCALES)[number];

const localeCookieOptions={
 path:'/',
 maxAge:31536000,
 sameSite:'lax' as const,
 secure:process.env.NODE_ENV==='production',
};

function securityContext(request:NextRequest){
 const requestHeaders=new Headers(request.headers);
 let policy:string|undefined;
 if(process.env.NODE_ENV==='production'){
  const nonce=btoa(crypto.randomUUID());
  policy=[
   "default-src 'self'",
   "base-uri 'self'",
   "object-src 'none'",
   "frame-ancestors 'none'",
   "frame-src 'self' https://www.credly.com https://credly.com",
   "form-action 'self'",
   `script-src 'self' https://cdn.credly.com 'nonce-${nonce}' 'strict-dynamic'`,
   "style-src 'self' 'unsafe-inline' https://cdn.credly.com https://www.credly.com",
   "img-src 'self' data: blob: https:",
   "font-src 'self' data: https:",
   "connect-src 'self' https://www.credly.com https://api.credly.com https://cdn.credly.com",
   "media-src 'self' blob:",
   "worker-src 'self' blob:",
   "manifest-src 'self'",
   "upgrade-insecure-requests",
  ].join('; ');
  requestHeaders.set('x-nonce',nonce);
  requestHeaders.set('Content-Security-Policy',policy);
 }
 return {requestHeaders,policy};
}

export function middleware(request:NextRequest){
 const {pathname}=request.nextUrl;

 // Redirect direct visits to the canonical Arabic entry point. Requests
 // internally rewritten from /ar carry a private routing marker and must
 // continue to the root page instead of entering a redirect loop.
 if(pathname==='/'){
  if(request.headers.get('x-portfolio-internal-locale-rewrite')==='1'){
   const {requestHeaders,policy}=securityContext(request);
   const response=NextResponse.next({request:{headers:requestHeaders}});
   if(policy)response.headers.set('Content-Security-Policy',policy);
   return response;
  }
  const target=request.nextUrl.clone();
  target.pathname='/ar';
  return NextResponse.redirect(target,308);
 }


 if(pathname.startsWith('/_next')||pathname.startsWith('/api/')||pathname==='/api'||pathname.includes('.')||pathname.startsWith('/.well-known')){
  return NextResponse.next();
 }

 const segments=pathname.split('/');
 const first=segments[1];

 // Explicit locale URLs (/ar/... and /en/...) are internally rewritten
 // to the existing route tree while preserving the visitor's language.
 if(LOCALES.includes(first as Locale)){
  const locale=first as Locale;
  const rest='/'+segments.slice(2).filter(Boolean).join('/');
  const target=request.nextUrl.clone();
  target.pathname=rest==='/'?'/':rest;
  request.cookies.set('portfolio-locale',locale);
  const {requestHeaders,policy}=securityContext(request);
  requestHeaders.set('x-portfolio-internal-locale-rewrite','1');
  requestHeaders.set('x-portfolio-locale',locale);
  const response=NextResponse.rewrite(target,{request:{headers:requestHeaders}});
  response.cookies.set('portfolio-locale',locale,localeCookieOptions);
  if(policy)response.headers.set('Content-Security-Policy',policy);
  return response;
 }

 // Keep internal links on the same URL instead of issuing a redirect
 // to /ar/... or /en/... on every click. This avoids an extra navigation
 // round-trip while retaining the locale in the cookie.
 const saved=request.cookies.get('portfolio-locale')?.value;
 const locale:Locale=saved==='en'?'en':'ar';
 request.cookies.set('portfolio-locale',locale);
 const {requestHeaders,policy}=securityContext(request);
 const response=NextResponse.rewrite(request.nextUrl,{request:{headers:requestHeaders}});
 response.cookies.set('portfolio-locale',locale,localeCookieOptions);
 if(policy)response.headers.set('Content-Security-Policy',policy);
 return response;
}

export const config={matcher:['/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)']};
