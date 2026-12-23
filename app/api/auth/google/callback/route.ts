import {NextRequest,NextResponse} from 'next/server';
import {authCookieName,setSession,verifyGoogleIdToken} from '@/lib/google-auth';

function authResult(status:'success'|'failed'){
 const configured=process.env.GOOGLE_REDIRECT_URI;
 let response:NextResponse;
 try{
  if(!configured)throw new Error('Missing OAuth callback configuration');
  const callback=new URL(configured);
  if(process.env.NODE_ENV==='production'&&callback.protocol!=='https:')throw new Error('OAuth callback must use HTTPS');
  const destination=new URL('/contact',callback.origin);
  destination.searchParams.set('auth',status);
  response=NextResponse.redirect(destination);
 }catch{
  response=NextResponse.json({error:'إعداد تسجيل الدخول غير صالح.'},{status:503});
 }
 response.headers.set('Cache-Control','no-store, max-age=0');
 response.headers.set('Pragma','no-cache');
 response.headers.set('Referrer-Policy','no-referrer');
 for(const key of ['google_oauth_state','google_oauth_nonce','google_oauth_verifier']){
  response.cookies.set(authCookieName(key),'',{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:0});
 }
 return response;
}

export async function GET(request:NextRequest){
 const failure=()=>authResult('failed');
 // Reject invalid callback configuration before exchanging a code or creating a session.
 try{
  const configured=process.env.GOOGLE_REDIRECT_URI;
  if(!configured)return failure();
  const callback=new URL(configured);
  if(process.env.NODE_ENV==='production'&&callback.protocol!=='https:')return failure();
 }catch{return failure();}
 try{
  const {searchParams}=new URL(request.url),code=searchParams.get('code'),state=searchParams.get('state');
  const jar=request.cookies,expectedState=jar.get(authCookieName('google_oauth_state'))?.value,nonce=jar.get(authCookieName('google_oauth_nonce'))?.value,verifier=jar.get(authCookieName('google_oauth_verifier'))?.value;
  if(searchParams.get('error')||!code||!state||!expectedState||state!==expectedState||!nonce||!verifier)return failure();
  const id=process.env.GOOGLE_CLIENT_ID,secret=process.env.GOOGLE_CLIENT_SECRET,redirect=process.env.GOOGLE_REDIRECT_URI;
  if(!id||!secret||!redirect)return failure();
  const body=new URLSearchParams({code,client_id:id,client_secret:secret,redirect_uri:redirect,grant_type:'authorization_code',code_verifier:verifier});
  const tokenResponse=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body,cache:'no-store',redirect:'error',signal:AbortSignal.timeout(10000)});
  if(!tokenResponse.ok)return failure();
  const tokens=await tokenResponse.json();if(typeof tokens.id_token!=='string')return failure();
  const user=await verifyGoogleIdToken(tokens.id_token,nonce);
  await setSession(user.email,user.name);
  return authResult('success');
 }catch{return failure();}
}
