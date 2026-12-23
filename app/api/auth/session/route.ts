import {NextRequest,NextResponse} from 'next/server';
import {authCookieName,getSession,sameOrigin} from '@/lib/google-auth';

export async function GET(){
 const session=await getSession();
 return NextResponse.json(
  {authenticated:!!session,user:session?{email:session.email,name:session.name}:null},
  {headers:{'Cache-Control':'no-store, max-age=0'}}
 );
}

export async function DELETE(request:NextRequest){
 if(!sameOrigin(request)){
  return NextResponse.json({error:'طلب غير صالح.'},{status:403,headers:{'Cache-Control':'no-store'}});
 }
 const response=NextResponse.json({ok:true},{headers:{'Cache-Control':'no-store'}});
 response.cookies.set(authCookieName('contact_session'),'',{
  httpOnly:true,
  secure:process.env.NODE_ENV==='production',
  sameSite:'lax',
  path:'/',
  maxAge:0,
 });
 return response;
}
