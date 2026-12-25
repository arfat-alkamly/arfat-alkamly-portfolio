import {NextRequest,NextResponse} from 'next/server';
import {createHash} from 'node:crypto';
import {getSession,rate,redis,sameOrigin} from '@/lib/google-auth';

const MAX_CONTACT_BODY_BYTES=24000;
class RequestBodyTooLargeError extends Error{}

async function readBoundedFormData(request:NextRequest,maxBytes:number){
 const contentType=request.headers.get('content-type')||'';
 if(!/^multipart\/form-data\s*;\s*boundary=/i.test(contentType)&&!/^application\/x-www-form-urlencoded(?:\s*;|$)/i.test(contentType)){
  throw new Error('صيغة الطلب غير صالحة.');
 }
 const reader=request.body?.getReader();
 if(!reader)throw new Error('محتوى الطلب فارغ.');
 const chunks:Uint8Array[]=[];let size=0;
 try{
  while(true){
   const {done,value}=await reader.read();
   if(done)break;
   if(!value)continue;
   size+=value.byteLength;
   if(size>maxBytes){
    try{await reader.cancel();}catch{/* The stream may already be closed. */}
    throw new RequestBodyTooLargeError();
   }
   chunks.push(value);
  }
 }finally{reader.releaseLock();}
 const body=new Uint8Array(size);let offset=0;
 for(const chunk of chunks){body.set(chunk,offset);offset+=chunk.byteLength;}
 return new Response(body,{headers:{'Content-Type':contentType}}).formData();
}

export async function POST(request:NextRequest){
 try{
  if(!sameOrigin(request))return NextResponse.json({error:'طلب غير صالح.'},{status:403});
  const session=await getSession();if(!session)return NextResponse.json({error:'أكد هويتك باستخدام Google قبل إرسال الرسالة.'},{status:401});
  const length=Number(request.headers.get('content-length')||0);
  if(Number.isFinite(length)&&length>MAX_CONTACT_BODY_BYTES)return NextResponse.json({error:'حجم الرسالة أكبر من المسموح.'},{status:413});
  let data:FormData;
  try{data=await readBoundedFormData(request,MAX_CONTACT_BODY_BYTES);}
  catch(error){
   if(error instanceof RequestBodyTooLargeError)return NextResponse.json({error:'حجم الرسالة أكبر من المسموح.'},{status:413});
   return NextResponse.json({error:'صيغة الطلب غير صالحة.'},{status:400});
  }
  if(String(data.get('website')||'').trim())return NextResponse.json({ok:true});
  const name=String(data.get('name')||'').trim(),email=String(data.get('email')||'').trim().toLowerCase(),subject=String(data.get('subject')||'').trim(),message=String(data.get('message')||'').trim();
  if(email!==session.email)return NextResponse.json({error:'البريد لا يطابق حساب Google الذي تم التحقق منه.'},{status:403});
  if(name.length<2||name.length>80||subject.length<3||subject.length>120||message.length<10||message.length>4000)return NextResponse.json({error:'تحقق من الحقول المدخلة وحاول مجددًا.'},{status:400});
  const emailKey=createHash('sha256').update(session.email).digest('hex');
  const forwarded=request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  const ip=request.headers.get('x-real-ip')?.trim()||forwarded||('account:'+emailKey);
  const day=new Date().toISOString().slice(0,10),ipKey=createHash('sha256').update(ip).digest('hex');
  const secondsToUtcMidnight=Math.max(1,Math.ceil((Date.UTC(new Date().getUTCFullYear(),new Date().getUTCMonth(),new Date().getUTCDate()+1)-Date.now())/1000));
  const [accountOk,ipOk,globalOk]=await Promise.all([rate('contact:account:'+emailKey,5,86400),rate('contact:ip:'+ipKey,8,3600),rate('contact:global:'+day,40,secondsToUtcMidnight)]);
  if(!accountOk||!ipOk||!globalOk)return NextResponse.json({error:'تم بلوغ حد الإرسال المسموح. حاول لاحقًا.'},{status:429});
  const formId=process.env.FORMSPREE_FORM_ID||'myeenwaq';
  if(!/^[a-zA-Z0-9]+$/.test(formId))return NextResponse.json({error:'إعداد استقبال الرسائل غير صالح.'},{status:503});
  const response=await fetch('https://formspree.io/f/'+formId,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({name,email,_replyto:session.email,_subject:subject,message}),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(10000)});
  if(!response.ok)return NextResponse.json({error:'لم يتم قبول الرسالة. حاول لاحقًا.'},{status:502});
  try{
   const auditScript="redis.call('LPUSH',KEYS[1],ARGV[1]); redis.call('LTRIM',KEYS[1],0,199); redis.call('EXPIRE',KEYS[1],2592000); return 1";
   await redis(['EVAL',auditScript,'1','contact:audit',JSON.stringify({account:emailKey,at:new Date().toISOString(),ip:ipKey})]);
  }catch{/* audit failure must not turn a delivered message into a retry */}
  return NextResponse.json({ok:true});
 }catch{return NextResponse.json({error:'خدمة إرسال الرسائل غير متاحة حاليًا.'},{status:503});}
}
