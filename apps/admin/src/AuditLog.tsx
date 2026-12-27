import { useEffect, useMemo, useState } from "react";
import { RefreshCw, Search, ShieldCheck } from "lucide-react";
import { getAdminToken } from "./auth/client";

type Locale="ar"|"en";
type AuditEvent={id:string;action:string;entityType:string;entityId:string|null;outcome:string;requestId:string|null;createdAt:string};
const labels={
 ar:{title:"سجل النشاط والتدقيق",sub:"عمليات الإدارة المسجلة داخل قاعدة البيانات",refresh:"تحديث",search:"ابحث في العمليات أو العناصر",loading:"جارٍ تحميل السجل...",empty:"لا توجد أحداث مسجلة بعد.",action:"العملية",entity:"العنصر",result:"النتيجة",date:"التاريخ",success:"نجاح",failed:"فشل",error:"تعذر تحميل سجل التدقيق."},
 en:{title:"Activity and audit log",sub:"Administrative actions recorded in the database",refresh:"Refresh",search:"Search actions or records",loading:"Loading audit events...",empty:"No events recorded yet.",action:"Action",entity:"Entity",result:"Outcome",date:"Date",success:"Success",failed:"Failed",error:"Could not load the audit log."}
};
export default function AuditLog({locale}:{locale:Locale}) {
 const t=labels[locale];const [events,setEvents]=useState<AuditEvent[]>([]);const [loading,setLoading]=useState(true);const [error,setError]=useState("");const [query,setQuery]=useState("");
 async function load(){setLoading(true);setError("");try{const token=await getAdminToken();if(!token)throw new Error("AUTH");const response=await fetch("/api/admin/audit?limit=100",{headers:{Authorization:"Bearer "+token}});if(!response.ok)throw new Error("LOAD");const data=await response.json() as {events:AuditEvent[]};setEvents(data.events);}catch{setError(t.error);}finally{setLoading(false);}}
 useEffect(()=>{void load();},[locale]);
 const filtered=useMemo(()=>events.filter(event=>(event.action+" "+event.entityType+" "+(event.entityId??"")+" "+event.outcome).toLowerCase().includes(query.toLowerCase())),[events,query]);
 return <section className="content-manager"><div className="manager-heading"><div><h1>{t.title}</h1><p>{t.sub}</p></div><button className="manager-secondary" onClick={()=>void load()}><RefreshCw size={15}/>{t.refresh}</button></div><div className="manager-toolbar"><div className="manager-search"><Search size={16}/><input value={query} placeholder={t.search} onChange={e=>setQuery(e.target.value)}/></div></div>{error&&<p className="manager-message">{error}</p>}<div className="records-panel">{loading?<p className="records-empty">{t.loading}</p>:filtered.length===0?<p className="records-empty">{t.empty}</p>:<div className="records-table-wrap"><table className="records-table"><thead><tr><th>{t.action}</th><th>{t.entity}</th><th>{t.result}</th><th>{t.date}</th><th>Request ID</th></tr></thead><tbody>{filtered.map(event=><tr key={event.id}><td><strong>{event.action}</strong></td><td>{event.entityType}{event.entityId?" · "+event.entityId.slice(0,8):""}</td><td><span className={event.outcome==="success"?"audit-success":"audit-failed"}><ShieldCheck size={13}/>{event.outcome==="success"?t.success:t.failed}</span></td><td>{new Date(event.createdAt).toLocaleString(locale)}</td><td dir="ltr">{event.requestId??"—"}</td></tr>)}</tbody></table></div>}</div></section>;
}
