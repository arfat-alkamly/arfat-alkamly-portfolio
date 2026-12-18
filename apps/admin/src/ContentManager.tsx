import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Archive, Edit3, Plus, RefreshCw, Search, Send, X } from "lucide-react";
import { getAdminToken } from "./auth/client";

type Locale = "ar" | "en";
type Row = { id:string; contentType:string; slug:string; status:string; visibility:string; version:number; updatedAt:string; title:string|null };
type Detail = { item: { id:string; contentType:string; slug:string; ownershipBasis:string; visibility:string; status:string; payload:Record<string,unknown>; version:number }; translations:{locale:string;title:string;summary:string|null;body:Record<string,unknown>;translationStatus:string}[] };
const types=["profile","education","experience","project","product","credential","skill","research","lab","contribution","publication","organization","award","achievement"];
const text={
 ar:{title:"إدارة المحتوى",sub:"السجلات المحفوظة في قاعدة التطوير",add:"إضافة سجل",edit:"تعديل",search:"ابحث بالعنوان أو المعرّف",type:"النوع",slug:"المعرّف (Slug)",ownership:"أساس الملكية",visibility:"الظهور",arTitle:"العنوان بالعربية",enTitle:"العنوان بالإنجليزية",arSummary:"الملخص بالعربية",enSummary:"الملخص بالإنجليزية",bodyAr:"التفاصيل بالعربية JSON",bodyEn:"التفاصيل بالإنجليزية JSON",payload:"البيانات المنظمة JSON",save:"حفظ كمسودة",cancel:"إلغاء",loading:"جارٍ التحميل...",empty:"لا توجد سجلات بعد.",status:"الحالة",draft:"مسودة",date:"آخر تحديث",archive:"أرشفة",publish:"نشر",review:"مراجعة",confirm:"هل تريد أرشفة هذا السجل؟",confirmPublish:"هل تريد نشر هذا المحتوى للعامة؟",version:"تعارض في النسخة؛ أعد تحميل السجل.",owner:"مملوك للمالك",contribution:"مساهمة للمالك",external:"جهة خارجية",third:"مرجع لطرف ثالث",private:"خاص",public:"عام",sensitive:"حساس",operational:"تشغيلي",saved:"تم حفظ السجل.",error:"تعذر تنفيذ العملية. راجع المدخلات وحاول مجددًا."},
 en:{title:"Content management",sub:"Records stored in the development database",add:"Add record",edit:"Edit",search:"Search title or slug",type:"Type",slug:"Slug",ownership:"Ownership",visibility:"Visibility",arTitle:"Arabic title",enTitle:"English title",arSummary:"Arabic summary",enSummary:"English summary",bodyAr:"Arabic detail JSON",bodyEn:"English detail JSON",payload:"Structured payload JSON",save:"Save as draft",cancel:"Cancel",loading:"Loading...",empty:"No records yet.",status:"Status",draft:"Draft",date:"Last updated",archive:"Archive",publish:"Publish",review:"In review",confirm:"Archive this record?",confirmPublish:"Publish this content publicly?",version:"Version conflict; reload the record.",owner:"Owner owned",contribution:"Owner contribution",external:"External organization",third:"Third-party reference",private:"Private",public:"Public",sensitive:"Sensitive",operational:"Operational",saved:"Record saved.",error:"Could not complete the operation. Review inputs and retry."}
};
const blank={contentType:"project",slug:"",ownershipBasis:"owner_owned",visibility:"owner_private",status:"draft",titleAr:"",titleEn:"",summaryAr:"",summaryEn:"",bodyAr:"{}",bodyEn:"{}",payload:"{}"};

export default function ContentManager({locale}:{locale:Locale}) {
 const t=text[locale];
 const [rows,setRows]=useState<Row[]>([]);
 const [loading,setLoading]=useState(true);
 const [search,setSearch]=useState("");
 const [showForm,setShowForm]=useState(false);
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState("");
 const [editing,setEditing]=useState<{id:string;version:number}|null>(null);
 const [form,setForm]=useState(blank);

 async function load() {
  setLoading(true);
  try {
   const token=await getAdminToken();
   if(!token) throw new Error("AUTH");
   const response=await fetch("/api/admin/content?locale="+locale+"&limit=100&search="+encodeURIComponent(search),{headers:{Authorization:"Bearer "+token}});
   if(!response.ok) throw new Error("LOAD");
   const data=await response.json() as {items:Row[]};
   setRows(data.items);
  } catch { setMessage(t.error); }
  finally { setLoading(false); }
 }
 useEffect(()=>{void load();},[locale]);

 function closeForm() { setShowForm(false);setEditing(null);setForm(blank); }

 async function edit(row:Row) {
  try {
   const token=await getAdminToken();
   const response=await fetch("/api/admin/content/"+row.id,{headers:{Authorization:"Bearer "+token}});
   if(!response.ok) throw new Error("LOAD");
   const data=await response.json() as Detail;
   const ar=data.translations.find(x=>x.locale==="ar");
   const en=data.translations.find(x=>x.locale==="en");
   setForm({
    contentType:data.item.contentType,slug:data.item.slug,ownershipBasis:data.item.ownershipBasis,
    visibility:data.item.visibility,titleAr:ar?.title??"",titleEn:en?.title??"",
    summaryAr:ar?.summary??"",summaryEn:en?.summary??"",bodyAr:JSON.stringify(ar?.body??{},null,2),bodyEn:JSON.stringify(en?.body??{},null,2),status:(data.item.status==="review"||data.item.status==="published")?"review":"draft",payload:JSON.stringify(data.item.payload,null,2)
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
    status:form.status,featured:false,sortOrder:0,payload,translations,changeSummary:editing?"Content updated":"Initial content entry",
    ...(editing?{expectedVersion:editing.version}:{})
   };
   const response=await fetch(editing?"/api/admin/content/"+editing.id:"/api/admin/content",{
    method:editing?"PATCH":"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify(body)
   });
   if(response.status===409) {setMessage(t.version);await load();return;}
   if(!response.ok) throw new Error("SAVE");
   closeForm();setMessage(t.saved);await load();
  } catch {setMessage(t.error);}
  finally {setBusy(false);}
 }

 async function publish(row:Row) {
  if(!window.confirm(t.confirmPublish)) return;
  try {
   const token=await getAdminToken();
   const response=await fetch("/api/admin/content/"+row.id+"/publish",{
    method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},
    body:JSON.stringify({expectedVersion:row.version,changeSummary:"Published by owner"})
   });
   if(response.status===409) {setMessage(t.version);await load();return;}
   if(!response.ok) throw new Error("PUBLISH");
   await load();
  } catch {setMessage(t.error);}
 }
 async function archive(row:Row) {
  if(!window.confirm(t.confirm)) return;
  try {
   const token=await getAdminToken();
   const response=await fetch("/api/admin/content/"+row.id+"/archive",{
    method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},
    body:JSON.stringify({expectedVersion:row.version,changeSummary:"Archived from administration"})
   });
   if(response.status===409) {setMessage(t.version);await load();return;}
   if(!response.ok) throw new Error("ARCHIVE");
   await load();
  } catch {setMessage(t.error);}
 }

 return <section className="content-manager">
  <div className="manager-heading"><div><h1>{t.title}</h1><p>{t.sub}</p></div><button className="manager-primary" onClick={()=>{setEditing(null);setForm(blank);setShowForm(true);}}><Plus size={16}/>{t.add}</button></div>
  {message&&<p className="manager-message" role="status">{message}</p>}
  <div className="manager-toolbar"><div className="manager-search"><Search size={16}/><input value={search} placeholder={t.search} onChange={e=>setSearch(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")void load();}}/></div><button className="manager-refresh" onClick={()=>void load()}><RefreshCw size={15}/></button></div>
  {showForm&&<div className="editor-backdrop"><form className="editor-card" onSubmit={save}>
   <div className="editor-head"><h2>{editing?t.edit:t.add}</h2><button type="button" onClick={closeForm} aria-label="Close"><X size={18}/></button></div>
   <div className="editor-grid">
    <label>{t.type}<select value={form.contentType} onChange={e=>setForm({...form,contentType:e.target.value})}>{types.map(v=><option key={v}>{v}</option>)}</select></label>
    <label>{t.slug}<input required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" value={form.slug} onChange={e=>setForm({...form,slug:e.target.value})}/></label>
    <label>{t.ownership}<select value={form.ownershipBasis} onChange={e=>setForm({...form,ownershipBasis:e.target.value})}><option value="owner_owned">{t.owner}</option><option value="owner_contribution">{t.contribution}</option><option value="external_organization">{t.external}</option><option value="third_party_reference">{t.third}</option><option value="platform_operational">{t.operational}</option></select></label>
    <label>{t.visibility}<select value={form.visibility} onChange={e=>setForm({...form,visibility:e.target.value})}><option value="owner_private">{t.private}</option><option value="public">{t.public}</option><option value="sensitive">{t.sensitive}</option><option value="operational">{t.operational}</option></select></label>
    <label>{t.status}<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option value="draft">{t.draft??"Draft"}</option><option value="review">{t.review}</option></select></label>
    <label>{t.arTitle}<input required value={form.titleAr} onChange={e=>setForm({...form,titleAr:e.target.value})}/></label>
    <label>{t.enTitle}<input value={form.titleEn} onChange={e=>setForm({...form,titleEn:e.target.value})}/></label>
    <label>{t.arSummary}<textarea value={form.summaryAr} onChange={e=>setForm({...form,summaryAr:e.target.value})}/></label>
    <label>{t.enSummary}<textarea value={form.summaryEn} onChange={e=>setForm({...form,summaryEn:e.target.value})}/></label>
    <label>{t.bodyAr}<textarea dir="ltr" spellCheck={false} value={form.bodyAr} onChange={e=>setForm({...form,bodyAr:e.target.value})}/></label>
    <label>{t.bodyEn}<textarea dir="ltr" spellCheck={false} value={form.bodyEn} onChange={e=>setForm({...form,bodyEn:e.target.value})}/></label>
    <label className="payload-field">{t.payload}<textarea dir="ltr" spellCheck={false} value={form.payload} onChange={e=>setForm({...form,payload:e.target.value})}/></label>
   </div>
   <div className="editor-actions"><button type="button" className="manager-secondary" onClick={closeForm}>{t.cancel}</button><button className="manager-primary" disabled={busy}>{busy?t.loading:t.save}</button></div>
  </form></div>}
  <div className="records-panel">{loading?<p className="records-empty">{t.loading}</p>:rows.length===0?<p className="records-empty">{t.empty}</p>:<div className="records-table-wrap"><table className="records-table"><thead><tr><th>{t.type}</th><th>{locale==="ar"?"العنوان":"Title"}</th><th>{t.slug}</th><th>{t.status}</th><th>{t.date}</th><th></th></tr></thead><tbody>{rows.map(row=><tr key={row.id}><td><span className="type-pill">{row.contentType}</span></td><td>{row.title||row.slug}</td><td dir="ltr">{row.slug}</td><td><span className="draft-pill">{row.status}</span></td><td>{new Date(row.updatedAt).toLocaleDateString(locale)}</td><td className="row-actions"><button onClick={()=>void edit(row)} title={t.edit}><Edit3 size={14}/></button>{row.status==="review"&&row.visibility==="public"&&<button onClick={()=>void publish(row)} title={t.publish}><Send size={14}/></button>}<button onClick={()=>void archive(row)} title={t.archive}><Archive size={14}/></button></td></tr>)}</tbody></table></div>}</div>
 </section>;
}