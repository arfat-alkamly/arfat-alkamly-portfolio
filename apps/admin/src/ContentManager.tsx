import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Plus, RefreshCw, Search } from "lucide-react";
import { getAdminToken } from "./auth/client";

type Locale = "ar" | "en";
type Row = { id:string; contentType:string; slug:string; status:string; version:number; updatedAt:string; title:string|null };
const types=["profile","education","experience","project","product","credential","skill","research","lab","contribution","publication","organization","award","achievement"];
const text={
 ar:{title:"إدارة المحتوى",sub:"السجلات المحفوظة في قاعدة التطوير",add:"إضافة سجل",search:"ابحث بالعنوان أو المعرّف",type:"النوع",slug:"المعرّف (Slug)",ownership:"أساس الملكية",visibility:"الظهور",arTitle:"العنوان بالعربية",enTitle:"العنوان بالإنجليزية",arSummary:"الملخص بالعربية",enSummary:"الملخص بالإنجليزية",payload:"البيانات المنظمة JSON",save:"حفظ كمسودة",cancel:"إلغاء",loading:"جارٍ التحميل...",empty:"لا توجد سجلات بعد.",draft:"مسودة",error:"تعذر تنفيذ العملية. راجع المدخلات وحاول مجددًا.",owner:"مملوك للمالك",contribution:"مساهمة للمالك",external:"جهة خارجية",third:"مرجع لطرف ثالث",private:"خاص",public:"عام",sensitive:"حساس",operational:"تشغيلي",saved:"تم حفظ السجل.",status:"الحالة",date:"آخر تحديث"},
 en:{title:"Content management",sub:"Records stored in the development database",add:"Add record",search:"Search title or slug",type:"Type",slug:"Slug",ownership:"Ownership",visibility:"Visibility",arTitle:"Arabic title",enTitle:"English title",arSummary:"Arabic summary",enSummary:"English summary",payload:"Structured payload JSON",save:"Save as draft",cancel:"Cancel",loading:"Loading...",empty:"No records yet.",draft:"Draft",error:"Could not complete the operation. Review inputs and retry.",owner:"Owner owned",contribution:"Owner contribution",external:"External organization",third:"Third-party reference",private:"Private",public:"Public",sensitive:"Sensitive",operational:"Operational",saved:"Record saved.",status:"Status",date:"Last updated"}
};

export default function ContentManager({locale}:{locale:Locale}) {
 const t=text[locale];
 const [rows,setRows]=useState<Row[]>([]);
 const [loading,setLoading]=useState(true);
 const [search,setSearch]=useState("");
 const [showForm,setShowForm]=useState(false);
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState("");
 const [form,setForm]=useState({contentType:"project",slug:"",ownershipBasis:"owner_owned",visibility:"owner_private",titleAr:"",titleEn:"",summaryAr:"",summaryEn:"",payload:"{}"});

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

 async function create(event:FormEvent<HTMLFormElement>) {
  event.preventDefault();setBusy(true);setMessage("");
  try {
   const payload=JSON.parse(form.payload) as Record<string,unknown>;
   const token=await getAdminToken();
   if(!token) throw new Error("AUTH");
   const translations=[{locale:"ar",title:form.titleAr,summary:form.summaryAr,body:{},translationStatus:"draft"}];
   if(form.titleEn.trim()) translations.push({locale:"en",title:form.titleEn,summary:form.summaryEn,body:{},translationStatus:"draft"});
   const response=await fetch("/api/admin/content",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({
    contentType:form.contentType,slug:form.slug,ownershipBasis:form.ownershipBasis,visibility:form.visibility,
    status:"draft",featured:false,sortOrder:0,payload,translations,changeSummary:"Initial content entry"
   })});
   if(!response.ok) throw new Error("SAVE");
   setShowForm(false);setMessage(t.saved);
   setForm({...form,slug:"",titleAr:"",titleEn:"",summaryAr:"",summaryEn:"",payload:"{}"});
   await load();
  } catch {setMessage(t.error);}
  finally {setBusy(false);}
 }

 return <section className="content-manager">
  <div className="manager-heading"><div><h1>{t.title}</h1><p>{t.sub}</p></div><button className="manager-primary" onClick={()=>setShowForm(true)}><Plus size={16}/>{t.add}</button></div>
  {message&&<p className="manager-message" role="status">{message}</p>}
  <div className="manager-toolbar"><div className="manager-search"><Search size={16}/><input value={search} placeholder={t.search} onChange={e=>setSearch(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")void load();}}/></div><button className="manager-refresh" onClick={()=>void load()}><RefreshCw size={15}/></button></div>
  {showForm&&<div className="editor-backdrop"><form className="editor-card" onSubmit={create}>
   <div className="editor-head"><h2>{t.add}</h2><button type="button" onClick={()=>setShowForm(false)}>×</button></div>
   <div className="editor-grid">
    <label>{t.type}<select value={form.contentType} onChange={e=>setForm({...form,contentType:e.target.value})}>{types.map(v=><option key={v}>{v}</option>)}</select></label>
    <label>{t.slug}<input required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" value={form.slug} onChange={e=>setForm({...form,slug:e.target.value})}/></label>
    <label>{t.ownership}<select value={form.ownershipBasis} onChange={e=>setForm({...form,ownershipBasis:e.target.value})}><option value="owner_owned">{t.owner}</option><option value="owner_contribution">{t.contribution}</option><option value="external_organization">{t.external}</option><option value="third_party_reference">{t.third}</option></select></label>
    <label>{t.visibility}<select value={form.visibility} onChange={e=>setForm({...form,visibility:e.target.value})}><option value="owner_private">{t.private}</option><option value="public">{t.public}</option><option value="sensitive">{t.sensitive}</option><option value="operational">{t.operational}</option></select></label>
    <label>{t.arTitle}<input required value={form.titleAr} onChange={e=>setForm({...form,titleAr:e.target.value})}/></label>
    <label>{t.enTitle}<input value={form.titleEn} onChange={e=>setForm({...form,titleEn:e.target.value})}/></label>
    <label>{t.arSummary}<textarea value={form.summaryAr} onChange={e=>setForm({...form,summaryAr:e.target.value})}/></label>
    <label>{t.enSummary}<textarea value={form.summaryEn} onChange={e=>setForm({...form,summaryEn:e.target.value})}/></label>
    <label className="payload-field">{t.payload}<textarea dir="ltr" spellCheck={false} value={form.payload} onChange={e=>setForm({...form,payload:e.target.value})}/></label>
   </div>
   <div className="editor-actions"><button type="button" className="manager-secondary" onClick={()=>setShowForm(false)}>{t.cancel}</button><button className="manager-primary" disabled={busy}>{busy?t.loading:t.save}</button></div>
  </form></div>}
  <div className="records-panel">{loading?<p className="records-empty">{t.loading}</p>:rows.length===0?<p className="records-empty">{t.empty}</p>:<div className="records-table-wrap"><table className="records-table"><thead><tr><th>{t.type}</th><th>{locale==="ar"?"العنوان":"Title"}</th><th>{t.slug}</th><th>{t.status}</th><th>{t.date}</th></tr></thead><tbody>{rows.map(row=><tr key={row.id}><td><span className="type-pill">{row.contentType}</span></td><td>{row.title||row.slug}</td><td dir="ltr">{row.slug}</td><td><span className="draft-pill">{row.status}</span></td><td>{new Date(row.updatedAt).toLocaleDateString(locale)}</td></tr>)}</tbody></table></div>}</div>
 </section>;
}