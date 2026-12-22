import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Archive, Edit3, History, Plus, RefreshCw, Search, Send, X } from "lucide-react";
import { getAdminToken } from "./auth/client";

type Locale = "ar" | "en";
type Row = { id:string; contentType:string; slug:string; status:string; visibility:string; version:number; updatedAt:string; title:string|null };
type Revision = { id:string; version:number; createdAt:string; changeSummary:string|null; snapshot:Record<string,unknown> };
type Detail = { item: { id:string; contentType:string; slug:string; ownershipBasis:string; visibility:string; status:string; featured:boolean; sortOrder:number; payload:Record<string,unknown>; version:number }; translations:{locale:string;title:string;summary:string|null;body:Record<string,unknown>;translationStatus:string}[] };
type PayloadField = {key:string;kind:"text"|"textarea"|"url"|"list"|"number"|"select";labelAr:string;labelEn:string;options?:string[]};
const types=["profile","education","experience","project","product","credential","skill","research","lab","contribution","publication","organization","award","achievement"];
const text={
 ar:{title:"إدارة المحتوى",sub:"السجلات المحفوظة في قاعدة التطوير",add:"إضافة سجل",edit:"تعديل",search:"ابحث بالعنوان أو المعرّف",type:"النوع",slug:"المعرّف (Slug)",ownership:"أساس الملكية",visibility:"الظهور",arTitle:"العنوان بالعربية",enTitle:"العنوان بالإنجليزية",arSummary:"الملخص بالعربية",enSummary:"الملخص بالإنجليزية",bodyAr:"التفاصيل بالعربية JSON",bodyEn:"التفاصيل بالإنجليزية JSON",payload:"البيانات المنظمة JSON",advanced:"تحرير JSON المتقدم",save:"حفظ",cancel:"إلغاء",loading:"جارٍ التحميل...",empty:"لا توجد سجلات بعد.",status:"الحالة",date:"آخر تحديث",history:"سجل التعديلات",revisions:"إصدارات المحتوى",noRevisions:"لا توجد إصدارات مسجلة",archive:"أرشفة",publish:"نشر",review:"مراجعة",draft:"مسودة",confirm:"هل تريد أرشفة هذا السجل؟",confirmPublish:"هل تريد نشر هذا المحتوى للعامة؟",version:"تعارض في النسخة؛ أعد تحميل السجل.",owner:"مملوك للمالك",contribution:"مساهمة للمالك",external:"جهة خارجية",third:"مرجع لطرف ثالث",private:"خاص",public:"عام",sensitive:"حساس",operational:"تشغيلي",featured:"محتوى مميز",sortOrder:"ترتيب العرض",saved:"تم حفظ السجل.",error:"تعذر تنفيذ العملية. راجع المدخلات وحاول مجددًا."},
 en:{title:"Content management",sub:"Records stored in the development database",add:"Add record",edit:"Edit",search:"Search title or slug",type:"Type",slug:"Slug",ownership:"Ownership",visibility:"Visibility",arTitle:"Arabic title",enTitle:"English title",arSummary:"Arabic summary",enSummary:"English summary",bodyAr:"Arabic detail JSON",bodyEn:"English detail JSON",payload:"Structured payload JSON",advanced:"Advanced JSON editor",save:"Save",cancel:"Cancel",loading:"Loading...",empty:"No records yet.",status:"Status",date:"Last updated",history:"Revision history",revisions:"Content revisions",noRevisions:"No revisions recorded",archive:"Archive",publish:"Publish",review:"In review",draft:"Draft",confirm:"Archive this record?",confirmPublish:"Publish this content publicly?",version:"Version conflict; reload the record.",owner:"Owner owned",contribution:"Owner contribution",external:"External organization",third:"Third-party reference",private:"Private",public:"Public",sensitive:"Sensitive",operational:"Operational",featured:"Featured content",sortOrder:"Display order",saved:"Record saved.",error:"Could not complete the operation. Review inputs and retry."}
};
const fieldSets:Record<string,PayloadField[]> = {
 project:[
  {key:"category",kind:"select",labelAr:"تصنيف المشروع",labelEn:"Project category",options:["cyber-defense","software","academic"]},
  {key:"stack",kind:"list",labelAr:"التقنيات (سطر لكل تقنية)",labelEn:"Technology stack (one per line)"},
  {key:"contribution",kind:"textarea",labelAr:"المساهمة بالعربية",labelEn:"Contribution (Arabic)"},
  {key:"contributionEn",kind:"textarea",labelAr:"المساهمة بالإنجليزية",labelEn:"Contribution (English)"},
  {key:"repository",kind:"url",labelAr:"رابط المستودع",labelEn:"Repository URL"},
  {key:"stage",kind:"select",labelAr:"مرحلة المشروع",labelEn:"Project stage",options:["starting","in-progress","completed"]},
  {key:"statusAr",kind:"text",labelAr:"الحالة بالعربية",labelEn:"Status (Arabic)"},
  {key:"statusEn",kind:"text",labelAr:"الحالة بالإنجليزية",labelEn:"Status (English)"},
  {key:"imagePath",kind:"text",labelAr:"مسار الصورة",labelEn:"Image path"},
  {key:"label",kind:"text",labelAr:"التسمية المختصرة",labelEn:"Short label"},
  {key:"status",kind:"text",labelAr:"الحالة",labelEn:"Status"}
 ],
 credential:[
  {key:"kind",kind:"select",labelAr:"نوع الشهادة",labelEn:"Credential kind",options:["professional","workshop"]},
  {key:"category",kind:"text",labelAr:"الفئة",labelEn:"Category"},
  {key:"issuerAr",kind:"text",labelAr:"الجهة المانحة بالعربية",labelEn:"Issuer (Arabic)"},
  {key:"issuerEn",kind:"text",labelAr:"الجهة المانحة بالإنجليزية",labelEn:"Issuer (English)"},
  {key:"programAr",kind:"text",labelAr:"البرنامج بالعربية",labelEn:"Program (Arabic)"},
  {key:"programEn",kind:"text",labelAr:"البرنامج بالإنجليزية",labelEn:"Program (English)"},
  {key:"dateAr",kind:"text",labelAr:"التاريخ بالعربية",labelEn:"Date (Arabic)"},
  {key:"dateEn",kind:"text",labelAr:"التاريخ بالإنجليزية",labelEn:"Date (English)"},
  {key:"skills",kind:"list",labelAr:"المهارات (سطر لكل مهارة)",labelEn:"Skills (one per line)"},
  {key:"competencies",kind:"list",labelAr:"الكفاءات (سطر لكل كفاءة)",labelEn:"Competencies (one per line)"},
  {key:"badgeId",kind:"text",labelAr:"معرّف الشارة",labelEn:"Badge ID"},
  {key:"verifyUrl",kind:"url",labelAr:"رابط التحقق",labelEn:"Verification URL"},
  {key:"documentUrl",kind:"url",labelAr:"رابط الوثيقة",labelEn:"Document URL"},
  {key:"imagePath",kind:"text",labelAr:"مسار صورة الشهادة",labelEn:"Certificate image path"},
  {key:"credentialCode",kind:"text",labelAr:"رمز الشهادة",labelEn:"Credential code"},
  {key:"date",kind:"text",labelAr:"التاريخ الأصلي",labelEn:"Original date"},
  {key:"descriptionAr",kind:"textarea",labelAr:"الوصف بالعربية",labelEn:"Description (Arabic)"},
  {key:"descriptionEn",kind:"textarea",labelAr:"الوصف بالإنجليزية",labelEn:"Description (English)"},
  {key:"image",kind:"text",labelAr:"مرجع الصورة",labelEn:"Image reference"}
 ],
 skill:[
  {key:"domainId",kind:"select",labelAr:"مجال المهارة",labelEn:"Skill domain",options:["engineering","cyber-defense","security-testing","networking","systems","data","research"]},
  {key:"level",kind:"text",labelAr:"المستوى بالعربية",labelEn:"Level (Arabic)"},
  {key:"levelEn",kind:"text",labelAr:"المستوى بالإنجليزية",labelEn:"Level (English)"},
  {key:"items",kind:"list",labelAr:"المهارات التابعة (سطر لكل مهارة)",labelEn:"Nested skills (one per line)"}
 ],
 profile:[
  {key:"roleAr",kind:"text",labelAr:"الدور بالعربية",labelEn:"Role (Arabic)"},
  {key:"roleEn",kind:"text",labelAr:"الدور بالإنجليزية",labelEn:"Role (English)"},
  {key:"locationAr",kind:"text",labelAr:"الموقع بالعربية",labelEn:"Location (Arabic)"},
  {key:"locationEn",kind:"text",labelAr:"الموقع بالإنجليزية",labelEn:"Location (English)"},
  {key:"programAr",kind:"text",labelAr:"البرنامج بالعربية",labelEn:"Program (Arabic)"},
  {key:"programEn",kind:"text",labelAr:"البرنامج بالإنجليزية",labelEn:"Program (English)"},
  {key:"academicLevel",kind:"number",labelAr:"المستوى الأكاديمي",labelEn:"Academic level"},
  {key:"orcid",kind:"text",labelAr:"معرّف ORCID",labelEn:"ORCID"},
  {key:"tagline",kind:"text",labelAr:"الشعار المهني",labelEn:"Professional tagline"}
 ],
 education:[
  {key:"institutionAr",kind:"text",labelAr:"المؤسسة بالعربية",labelEn:"Institution (Arabic)"},
  {key:"institutionEn",kind:"text",labelAr:"المؤسسة بالإنجليزية",labelEn:"Institution (English)"},
  {key:"programAr",kind:"text",labelAr:"البرنامج بالعربية",labelEn:"Program (Arabic)"},
  {key:"programEn",kind:"text",labelAr:"البرنامج بالإنجليزية",labelEn:"Program (English)"},
  {key:"degreeAr",kind:"text",labelAr:"الدرجة بالعربية",labelEn:"Degree (Arabic)"},
  {key:"degreeEn",kind:"text",labelAr:"الدرجة بالإنجليزية",labelEn:"Degree (English)"},
  {key:"startYear",kind:"number",labelAr:"سنة البداية",labelEn:"Start year"},
  {key:"endYear",kind:"number",labelAr:"سنة النهاية",labelEn:"End year"},
  {key:"currentLevel",kind:"number",labelAr:"المستوى الحالي",labelEn:"Current level"},
  {key:"status",kind:"text",labelAr:"الحالة",labelEn:"Status"}
 ],
 experience:[
  {key:"organizationAr",kind:"text",labelAr:"الجهة بالعربية",labelEn:"Organization (Arabic)"},
  {key:"organizationEn",kind:"text",labelAr:"الجهة بالإنجليزية",labelEn:"Organization (English)"},
  {key:"roleAr",kind:"text",labelAr:"الدور بالعربية",labelEn:"Role (Arabic)"},
  {key:"roleEn",kind:"text",labelAr:"الدور بالإنجليزية",labelEn:"Role (English)"},
  {key:"groupAr",kind:"text",labelAr:"الفريق بالعربية",labelEn:"Group (Arabic)"},
  {key:"groupEn",kind:"text",labelAr:"الفريق بالإنجليزية",labelEn:"Group (English)"},
  {key:"link",kind:"url",labelAr:"الرابط",labelEn:"Link"}
 ],
 lab:[
  {key:"category",kind:"text",labelAr:"التصنيف",labelEn:"Category"},
  {key:"status",kind:"text",labelAr:"الحالة",labelEn:"Status"},
  {key:"environment",kind:"textarea",labelAr:"البيئة",labelEn:"Environment"},
  {key:"tools",kind:"list",labelAr:"الأدوات",labelEn:"Tools"},
  {key:"objectives",kind:"list",labelAr:"الأهداف",labelEn:"Objectives"},
  {key:"workflow",kind:"list",labelAr:"سير العمل",labelEn:"Workflow"},
  {key:"safety",kind:"textarea",labelAr:"حدود السلامة والنطاق",labelEn:"Safety and scope"},
  {key:"outputs",kind:"list",labelAr:"المخرجات",labelEn:"Outputs"},
  {key:"goal",kind:"textarea",labelAr:"الهدف",labelEn:"Goal"},
  {key:"icon",kind:"text",labelAr:"معرّف الأيقونة",labelEn:"Icon identifier"}
 ],
 research:[
  {key:"status",kind:"text",labelAr:"حالة البحث",labelEn:"Research status"},
  {key:"question",kind:"textarea",labelAr:"سؤال البحث",labelEn:"Research question"},
  {key:"method",kind:"textarea",labelAr:"المنهجية",labelEn:"Method"},
  {key:"outcome",kind:"textarea",labelAr:"المخرجات المتوقعة",labelEn:"Expected outcome"},
  {key:"tags",kind:"list",labelAr:"الوسوم",labelEn:"Tags"},
  {key:"tone",kind:"select",labelAr:"مرحلة الفكرة",labelEn:"Research stage",options:["approved","preparing","active"]},
  {key:"category",kind:"text",labelAr:"التصنيف",labelEn:"Category"},
  {key:"categoryAr",kind:"text",labelAr:"التصنيف بالعربية",labelEn:"Category (Arabic)"},
  {key:"categoryEn",kind:"text",labelAr:"التصنيف بالإنجليزية",labelEn:"Category (English)"},
  {key:"questionAr",kind:"textarea",labelAr:"سؤال البحث بالعربية",labelEn:"Research question (Arabic)"},
  {key:"questionEn",kind:"textarea",labelAr:"سؤال البحث بالإنجليزية",labelEn:"Research question (English)"},
  {key:"methodAr",kind:"textarea",labelAr:"المنهجية بالعربية",labelEn:"Method (Arabic)"},
  {key:"methodEn",kind:"textarea",labelAr:"المنهجية بالإنجليزية",labelEn:"Method (English)"},
  {key:"outcomeAr",kind:"textarea",labelAr:"المخرجات بالعربية",labelEn:"Outcome (Arabic)"},
  {key:"outcomeEn",kind:"textarea",labelAr:"المخرجات بالإنجليزية",labelEn:"Outcome (English)"},
  {key:"statusAr",kind:"text",labelAr:"الحالة بالعربية",labelEn:"Status (Arabic)"},
  {key:"statusEn",kind:"text",labelAr:"الحالة بالإنجليزية",labelEn:"Status (English)"}
 ]
 ,
 product:[
  {key:"category",kind:"text",labelAr:"فئة المنتج",labelEn:"Product category"},
  {key:"platform",kind:"text",labelAr:"المنصة أو البيئة",labelEn:"Platform or environment"},
  {key:"stack",kind:"list",labelAr:"التقنيات",labelEn:"Technology stack"},
  {key:"repository",kind:"url",labelAr:"المستودع",labelEn:"Repository"},
  {key:"website",kind:"url",labelAr:"الموقع",labelEn:"Website"},
  {key:"stage",kind:"text",labelAr:"مرحلة المنتج",labelEn:"Product stage"},
  {key:"status",kind:"text",labelAr:"الحالة",labelEn:"Status"},
  {key:"imagePath",kind:"text",labelAr:"مسار الصورة",labelEn:"Image path"}
 ],
 contribution:[
  {key:"kind",kind:"text",labelAr:"نوع المساهمة",labelEn:"Contribution type"},
  {key:"organizationAr",kind:"text",labelAr:"الجهة بالعربية",labelEn:"Organization (Arabic)"},
  {key:"organizationEn",kind:"text",labelAr:"الجهة بالإنجليزية",labelEn:"Organization (English)"},
  {key:"roleAr",kind:"text",labelAr:"الدور بالعربية",labelEn:"Role (Arabic)"},
  {key:"roleEn",kind:"text",labelAr:"الدور بالإنجليزية",labelEn:"Role (English)"},
  {key:"repository",kind:"url",labelAr:"المستودع",labelEn:"Repository"},
  {key:"date",kind:"text",labelAr:"التاريخ",labelEn:"Date"},
  {key:"descriptionAr",kind:"textarea",labelAr:"وصف المساهمة بالعربية",labelEn:"Contribution description (Arabic)"},
  {key:"descriptionEn",kind:"textarea",labelAr:"وصف المساهمة بالإنجليزية",labelEn:"Contribution description (English)"}
 ],
 publication:[
  {key:"kind",kind:"text",labelAr:"نوع المنشور",labelEn:"Publication type"},
  {key:"venue",kind:"text",labelAr:"المنصة أو جهة النشر",labelEn:"Venue or publisher"},
  {key:"publisher",kind:"text",labelAr:"الناشر",labelEn:"Publisher"},
  {key:"publicationDate",kind:"text",labelAr:"تاريخ النشر",labelEn:"Publication date"},
  {key:"doi",kind:"text",labelAr:"معرّف DOI",labelEn:"DOI"},
  {key:"url",kind:"url",labelAr:"رابط النشر",labelEn:"Publication URL"},
  {key:"authors",kind:"list",labelAr:"المؤلفون (سطر لكل اسم)",labelEn:"Authors (one per line)"}
 ],
 organization:[
  {key:"kind",kind:"text",labelAr:"نوع المؤسسة",labelEn:"Organization type"},
  {key:"website",kind:"url",labelAr:"الموقع الرسمي",labelEn:"Official website"},
  {key:"roleAr",kind:"text",labelAr:"الدور بالعربية",labelEn:"Role (Arabic)"},
  {key:"roleEn",kind:"text",labelAr:"الدور بالإنجليزية",labelEn:"Role (English)"},
  {key:"relationship",kind:"text",labelAr:"طبيعة العلاقة",labelEn:"Relationship"},
  {key:"startDate",kind:"text",labelAr:"تاريخ البداية",labelEn:"Start date"},
  {key:"endDate",kind:"text",labelAr:"تاريخ النهاية",labelEn:"End date"},
  {key:"logoPath",kind:"text",labelAr:"مسار الشعار",labelEn:"Logo path"}
 ],
 award:[
  {key:"issuerAr",kind:"text",labelAr:"الجهة المانحة بالعربية",labelEn:"Issuer (Arabic)"},
  {key:"issuerEn",kind:"text",labelAr:"الجهة المانحة بالإنجليزية",labelEn:"Issuer (English)"},
  {key:"category",kind:"text",labelAr:"الفئة",labelEn:"Category"},
  {key:"dateAr",kind:"text",labelAr:"التاريخ بالعربية",labelEn:"Date (Arabic)"},
  {key:"dateEn",kind:"text",labelAr:"التاريخ بالإنجليزية",labelEn:"Date (English)"},
  {key:"credentialUrl",kind:"url",labelAr:"رابط الإثبات",labelEn:"Evidence URL"},
  {key:"descriptionAr",kind:"textarea",labelAr:"الوصف بالعربية",labelEn:"Description (Arabic)"},
  {key:"descriptionEn",kind:"textarea",labelAr:"الوصف بالإنجليزية",labelEn:"Description (English)"}
 ],
 achievement:[
  {key:"category",kind:"text",labelAr:"فئة الإنجاز",labelEn:"Achievement category"},
  {key:"dateAr",kind:"text",labelAr:"التاريخ بالعربية",labelEn:"Date (Arabic)"},
  {key:"dateEn",kind:"text",labelAr:"التاريخ بالإنجليزية",labelEn:"Date (English)"},
  {key:"metric",kind:"text",labelAr:"المؤشر أو النتيجة",labelEn:"Metric or result"},
  {key:"evidenceUrl",kind:"url",labelAr:"رابط الإثبات",labelEn:"Evidence URL"},
  {key:"relatedProject",kind:"text",labelAr:"المشروع المرتبط",labelEn:"Related project"},
  {key:"descriptionAr",kind:"textarea",labelAr:"الوصف بالعربية",labelEn:"Description (Arabic)"},
  {key:"descriptionEn",kind:"textarea",labelAr:"الوصف بالإنجليزية",labelEn:"Description (English)"}
 ],
};
function defaultPayload(type:string):Record<string,unknown>{
 if(type==="project") return {category:"academic",stack:[],contribution:""};
 if(type==="credential") return {kind:"professional",category:""};
 if(type==="skill") return {domainId:"engineering",level:""};
 if(type==="lab") return {category:"",status:""};
 if(type==="research") return {status:"",question:"",method:"",outcome:""};
 if(type==="product") return {category:"",stack:[],stage:""};
 if(type==="contribution") return {kind:"",descriptionAr:"",descriptionEn:""};
 if(type==="publication") return {kind:"",authors:[]};
 if(type==="organization") return {kind:"",relationship:""};
 if(type==="award") return {category:""};
 if(type==="achievement") return {category:""};
 return {};
}
const blank={contentType:"project",slug:"",ownershipBasis:"owner_owned",visibility:"owner_private",status:"draft",featured:false,sortOrder:0,titleAr:"",titleEn:"",summaryAr:"",summaryEn:"",bodyAr:"{}",bodyEn:"{}",payload:JSON.stringify(defaultPayload("project"),null,2)};

export default function ContentManager({locale,allowedTypes,statusFilter,title,description}:{locale:Locale;allowedTypes?:readonly string[];statusFilter?:string;title?:string;description?:string}) {
 const t=text[locale];
 const typeKey=allowedTypes?.join(",")??"";
 const defaultType=allowedTypes?.[0]??"project";
 const [rows,setRows]=useState<Row[]>([]);
 const [loading,setLoading]=useState(true);
 const [search,setSearch]=useState("");
 const [showForm,setShowForm]=useState(false);
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState("");
 const [editing,setEditing]=useState<{id:string;version:number}|null>(null);
 const [revisionTarget,setRevisionTarget]=useState<string|null>(null);
 const [revisionRows,setRevisionRows]=useState<Revision[]>([]);
 const [revisionLoading,setRevisionLoading]=useState(false);
 const [form,setForm]=useState(()=>({...blank,contentType:defaultType,payload:JSON.stringify(defaultPayload(defaultType),null,2)}));

 async function load() {
  setLoading(true);
  try {
   const token=await getAdminToken();
   if(!token) throw new Error("AUTH");
   const params=new URLSearchParams({locale,limit:"100"});
   if(typeKey) params.set("types",typeKey);
   if(statusFilter) params.set("status",statusFilter);
   if(search.trim()) params.set("search",search.trim());
   const response=await fetch("/api/admin/content?"+params.toString(),{headers:{Authorization:"Bearer "+token}});
   if(!response.ok) throw new Error("LOAD");
   const data=await response.json() as {items:Row[]};
   setRows(data.items);
  } catch { setMessage(t.error); }
  finally { setLoading(false); }
 }
 useEffect(()=>{void load();},[locale,typeKey,statusFilter]);
 function closeForm(){setShowForm(false);setEditing(null);setForm({...blank,contentType:defaultType,payload:JSON.stringify(defaultPayload(defaultType),null,2)});}
 function payloadObject(){try{return JSON.parse(form.payload) as Record<string,unknown>;}catch{return {};}}
 function setPayloadField(key:string,value:unknown){
  const current=payloadObject();
  setForm({...form,payload:JSON.stringify({...current,[key]:value},null,2)});
 }

 async function edit(row:Row) {
  try {
   const token=await getAdminToken();
   const response=await fetch("/api/admin/content/"+row.id,{headers:{Authorization:"Bearer "+token}});
   if(!response.ok) throw new Error("LOAD");
   const data=await response.json() as Detail;
   const ar=data.translations.find(x=>x.locale==="ar"),en=data.translations.find(x=>x.locale==="en");
   setForm({
    contentType:data.item.contentType,slug:data.item.slug,ownershipBasis:data.item.ownershipBasis,
    visibility:data.item.visibility,status:(data.item.status==="review"||data.item.status==="published")?"review":"draft",
    featured:data.item.featured,sortOrder:data.item.sortOrder,titleAr:ar?.title??"",titleEn:en?.title??"",
    summaryAr:ar?.summary??"",summaryEn:en?.summary??"",bodyAr:JSON.stringify(ar?.body??{},null,2),
    bodyEn:JSON.stringify(en?.body??{},null,2),payload:JSON.stringify(data.item.payload,null,2)
   });
   setEditing({id:data.item.id,version:data.item.version});setShowForm(true);setMessage("");
  } catch {setMessage(t.error);}
 }

 async function save(event:FormEvent<HTMLFormElement>) {
  event.preventDefault();setBusy(true);setMessage("");
  try {
   const payload=JSON.parse(form.payload) as Record<string,unknown>;
   const bodyAr=JSON.parse(form.bodyAr) as Record<string,unknown>;
   const bodyEn=JSON.parse(form.bodyEn) as Record<string,unknown>;
   const token=await getAdminToken();
   if(!token) throw new Error("AUTH");
   const translations=[{locale:"ar",title:form.titleAr,summary:form.summaryAr,body:bodyAr,translationStatus:"complete"}];
   if(form.titleEn.trim()) translations.push({locale:"en",title:form.titleEn,summary:form.summaryEn,body:bodyEn,translationStatus:"complete"});
   const body={
    contentType:form.contentType,slug:form.slug,ownershipBasis:form.ownershipBasis,visibility:form.visibility,
    status:form.status,featured:form.featured,sortOrder:Number(form.sortOrder),payload,translations,
    changeSummary:editing?"Content updated":"Initial content entry",
    ...(editing?{expectedVersion:editing.version}:{})
   };
   const response=await fetch(editing?"/api/admin/content/"+editing.id:"/api/admin/content",{
    method:editing?"PATCH":"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify(body)
   });
   if(response.status===409){setMessage(t.version);await load();return;}
   if(!response.ok) throw new Error("SAVE");
   closeForm();setMessage(t.saved);await load();
  } catch {setMessage(t.error);}
  finally {setBusy(false);}
 }

 async function showRevisions(row:Row) {
  setRevisionTarget(row.slug);setRevisionLoading(true);setRevisionRows([]);
  try {
   const token=await getAdminToken();
   const response=await fetch("/api/admin/content/"+row.id+"/revisions",{headers:{Authorization:"Bearer "+token}});
   if(!response.ok) throw new Error("REVISIONS");
   const data=await response.json() as {revisions:Revision[]};
   setRevisionRows(data.revisions);
  } catch {setMessage(t.error);}
  finally {setRevisionLoading(false);}
 }
 async function publish(row:Row) {
  if(!window.confirm(t.confirmPublish)) return;
  try {
   const token=await getAdminToken();
   const response=await fetch("/api/admin/content/"+row.id+"/publish",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({expectedVersion:row.version,changeSummary:"Published by owner"})});
   if(response.status===409){setMessage(t.version);await load();return;}
   if(!response.ok) throw new Error("PUBLISH");
   await load();
  } catch {setMessage(t.error);}
 }
 async function archive(row:Row) {
  if(!window.confirm(t.confirm)) return;
  try {
   const token=await getAdminToken();
   const response=await fetch("/api/admin/content/"+row.id+"/archive",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({expectedVersion:row.version,changeSummary:"Archived from administration"})});
   if(response.status===409){setMessage(t.version);await load();return;}
   if(!response.ok) throw new Error("ARCHIVE");
   await load();
  } catch {setMessage(t.error);}
 }

 const payload=payloadObject();
 const fields=fieldSets[form.contentType]??[];
 return <section className="content-manager">
  <div className="manager-heading"><div><h1>{title??t.title}</h1><p>{description??t.sub}</p></div><button className="manager-primary" onClick={()=>{setEditing(null);setForm({...blank,contentType:defaultType,payload:JSON.stringify(defaultPayload(defaultType),null,2)});setShowForm(true);}}><Plus size={16}/>{t.add}</button></div>
  {message&&<p className="manager-message" role="status">{message}</p>}
  <div className="manager-toolbar"><div className="manager-search"><Search size={16}/><input value={search} placeholder={t.search} onChange={e=>setSearch(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")void load();}}/></div><button className="manager-refresh" onClick={()=>void load()}><RefreshCw size={15}/></button></div>
  {showForm&&<div className="editor-backdrop"><form className="editor-card" onSubmit={save}>
   <div className="editor-head"><h2>{editing?t.edit:t.add}</h2><button type="button" onClick={closeForm} aria-label="Close"><X size={18}/></button></div>
   <div className="editor-grid">
    <label>{t.type}<select disabled={Boolean(allowedTypes&&allowedTypes.length===1)} value={form.contentType} onChange={e=>{const type=e.target.value;setForm({...form,contentType:type,payload:JSON.stringify(defaultPayload(type),null,2)});}}>{(allowedTypes??types).map(v=><option key={v}>{v}</option>)}</select></label>
    <label>{t.slug}<input required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" value={form.slug} onChange={e=>setForm({...form,slug:e.target.value})}/></label>
    <label>{t.ownership}<select value={form.ownershipBasis} onChange={e=>setForm({...form,ownershipBasis:e.target.value})}><option value="owner_owned">{t.owner}</option><option value="owner_contribution">{t.contribution}</option><option value="external_organization">{t.external}</option><option value="third_party_reference">{t.third}</option><option value="platform_operational">{t.operational}</option></select></label>
    <label>{t.visibility}<select value={form.visibility} onChange={e=>setForm({...form,visibility:e.target.value})}><option value="owner_private">{t.private}</option><option value="public">{t.public}</option><option value="sensitive">{t.sensitive}</option><option value="operational">{t.operational}</option></select></label>
    <label>{t.status}<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option value="draft">{t.draft}</option><option value="review">{t.review}</option></select></label>
    <label>{t.sortOrder}<input type="number" value={form.sortOrder} onChange={e=>setForm({...form,sortOrder:Number(e.target.value)})}/></label>
    <label className="editor-check"><input type="checkbox" checked={form.featured} onChange={e=>setForm({...form,featured:e.target.checked})}/>{t.featured}</label>
    <label>{t.arTitle}<input required value={form.titleAr} onChange={e=>setForm({...form,titleAr:e.target.value})}/></label>
    <label>{t.enTitle}<input value={form.titleEn} onChange={e=>setForm({...form,titleEn:e.target.value})}/></label>
    <label>{t.arSummary}<textarea value={form.summaryAr} onChange={e=>setForm({...form,summaryAr:e.target.value})}/></label>
    <label>{t.enSummary}<textarea value={form.summaryEn} onChange={e=>setForm({...form,summaryEn:e.target.value})}/></label>
    <label>{t.bodyAr}<textarea dir="ltr" spellCheck={false} value={form.bodyAr} onChange={e=>setForm({...form,bodyAr:e.target.value})}/></label>
    <label>{t.bodyEn}<textarea dir="ltr" spellCheck={false} value={form.bodyEn} onChange={e=>setForm({...form,bodyEn:e.target.value})}/></label>
   </div>
   {fields.length>0&&<div className="payload-fields"><h3>{t.payload}</h3><div className="editor-grid">{fields.map(field=>{
    const value=payload[field.key];
    const label=locale==="ar"?field.labelAr:field.labelEn;
    if(field.kind==="select") return <label key={field.key}>{label}<select value={String(value??"")} onChange={e=>setPayloadField(field.key,e.target.value)}><option value="">—</option>{field.options?.map(option=><option key={option}>{option}</option>)}</select></label>;
    if(field.kind==="list") return <label key={field.key}>{label}<textarea value={Array.isArray(value)?value.join("\n"):String(value??"")} onChange={e=>setPayloadField(field.key,e.target.value.split("\n").map(x=>x.trim()).filter(Boolean))}/></label>;
    if(field.kind==="textarea") return <label key={field.key}>{label}<textarea value={String(value??"")} onChange={e=>setPayloadField(field.key,e.target.value)}/></label>;
    return <label key={field.key}>{label}<input type={field.kind==="url"?"url":field.kind==="number"?"number":"text"} value={String(value??"")} onChange={e=>setPayloadField(field.key,field.kind==="number"?Number(e.target.value):e.target.value)}/></label>;
   })}</div></div>}
   <details className="advanced-json"><summary>{t.advanced}</summary><textarea dir="ltr" spellCheck={false} value={form.payload} onChange={e=>setForm({...form,payload:e.target.value})}/></details>
   <div className="editor-actions"><button type="button" className="manager-secondary" onClick={closeForm}>{t.cancel}</button><button className="manager-primary" disabled={busy}>{busy?t.loading:t.save}</button></div>
  </form></div>}
  {revisionTarget&&<div className="editor-backdrop"><div className="editor-card revision-card"><div className="editor-head"><div><h2>{t.revisions}</h2><p>{revisionTarget}</p></div><button type="button" onClick={()=>setRevisionTarget(null)} aria-label="Close"><X size={18}/></button></div>{revisionLoading?<p className="records-empty">{t.loading}</p>:revisionRows.length===0?<p className="records-empty">{t.noRevisions}</p>:<div className="revision-list">{revisionRows.map(rev=><article key={rev.id} className="revision-item"><div><strong>v{rev.version}</strong><span>{new Date(rev.createdAt).toLocaleString(locale)}</span></div><p>{rev.changeSummary||"—"}</p><details><summary>{t.advanced}</summary><pre>{JSON.stringify(rev.snapshot,null,2)}</pre></details></article>)}</div>}</div></div>}
  <div className="records-panel">{loading?<p className="records-empty">{t.loading}</p>:rows.length===0?<p className="records-empty">{t.empty}</p>:<div className="records-table-wrap"><table className="records-table"><thead><tr><th>{t.type}</th><th>{locale==="ar"?"العنوان":"Title"}</th><th>{t.slug}</th><th>{t.status}</th><th>{t.date}</th><th></th></tr></thead><tbody>{rows.map(row=><tr key={row.id}><td><span className="type-pill">{row.contentType}</span></td><td>{row.title||row.slug}</td><td dir="ltr">{row.slug}</td><td><span className="draft-pill">{row.status}</span></td><td>{new Date(row.updatedAt).toLocaleDateString(locale)}</td><td className="row-actions"><button onClick={()=>void edit(row)} title={t.edit}><Edit3 size={14}/></button><button onClick={()=>void showRevisions(row)} title={t.history}><History size={14}/></button>{row.status==="review"&&row.visibility==="public"&&<button onClick={()=>void publish(row)} title={t.publish}><Send size={14}/></button>}<button onClick={()=>void archive(row)} title={t.archive}><Archive size={14}/></button></td></tr>)}</tbody></table></div>}</div>
 </section>;
}