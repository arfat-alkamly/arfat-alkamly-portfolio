import {NextRequest,NextResponse} from 'next/server';

const LOCALES=['ar','en'] as const;
type Locale=(typeof LOCALES)[number];

const localeCookieOptions={
 path:'/',
 maxAge:31536000,
 sameSite:'lax' as const,
 secure:process.env.NODE_ENV==='production',
};

function localeRequestHeaders(request:NextRequest,locale:Locale){
 request.cookies.set('portfolio-locale',locale);
 const headers=new Headers(request.headers);
 headers.set('cookie',request.cookies.toString());
 headers.set('x-portfolio-locale',locale);
 return headers;
}

export function middleware(request:NextRequest){
 const {pathname}=request.nextUrl;

 if(pathname.startsWith('/_next')||pathname.startsWith('/api/')||pathname==='/api'||pathname.includes('.')||pathname.startsWith('/.well-known')){
  return NextResponse.next();
 }

 const segments=pathname.split('/');
 const first=segments[1];

 // Explicit locale URLs (/ar/... and /en/...) are internally rewritten
 // while forwarding the selected locale to the server-rendered layout.
 if(LOCALES.includes(first as Locale)){
  const locale=first as Locale;
  const rest='/'+segments.slice(2).filter(Boolean).join('/');
  const target=request.nextUrl.clone();
  target.pathname=rest==='/'?'/':rest;
  const requestHeaders=localeRequestHeaders(request,locale);
  const response=NextResponse.rewrite(target,{request:{headers:requestHeaders}});
  response.cookies.set('portfolio-locale',locale,localeCookieOptions);
  return response;
 }

 // Keep internal links on the same URL instead of issuing a redirect to a
 // locale-prefixed route, while preserving the selected locale on the request.
 const saved=request.cookies.get('portfolio-locale')?.value;
 const locale:Locale=saved==='en'?'en':'ar';
 const requestHeaders=localeRequestHeaders(request,locale);
 const response=NextResponse.rewrite(request.nextUrl,{request:{headers:requestHeaders}});
 response.cookies.set('portfolio-locale',locale,localeCookieOptions);
 return response;
}

export const config={matcher:['/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)']};
