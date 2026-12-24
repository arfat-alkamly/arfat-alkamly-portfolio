"use client";
import {useEffect,useMemo,useState} from 'react';
import Link from 'next/link';
import {ArrowUpLeft,Braces,Code2,Database,Network,Search,ShieldCheck,Workflow,Layers3,FileSearch,Activity,ChevronDown,ScanSearch,Server,BookOpenCheck} from 'lucide-react';
import type {LucideIcon} from 'lucide-react';
import {skillDomainsAr,type ArabicSkillLevel,type SkillIconKey} from '../../data/skills-directory';

type Level=ArabicSkillLevel;
type Skill={name:string;level:Level;note:string};
type Domain={id:string;title:string;en:string;description:string;icon:SkillIconKey;Icon:LucideIcon;skills:Skill[]};
const domainIcons:Record<SkillIconKey,LucideIcon>={code:Code2,shield:ShieldCheck,scan:ScanSearch,network:Network,server:Server,database:Database,workflow:Workflow};
const domains:Domain[]=skillDomainsAr.map(domain=>({...domain,Icon:domainIcons[domain.icon]}));
const filters=[['all','الكل (44)'],['engineering','البرمجة'],['cyber-defense','الدفاع وSOC'],['security-testing','اختبار الأمن'],['networking','الشبكات'],['systems','الأنظمة'],['data','قواعد البيانات'],['research','التحليل والبحث']];
const evidenceByDomain:Record<string,{label:string;href:string;note:string}[]> = {
 engineering:[
  {label:'CryptoLab-Pro',href:'/projects/cryptolab-pro',note:'JavaScript · Web Crypto API · تطبيق تشفير وتحليل'},
  {label:'Academic OS',href:'/projects/academic-os',note:'Flutter · Dart · SQLite · مشروع قيد التطوير'},
  {label:'CyberKey Suite Enterprise',href:'/projects/crypto-master-enterprise',note:'Python · تطبيق سطح مكتب للتشفير والتحليل · قيد التطوير'}
 ],
 'cyber-defense':[
  {label:'AEGIS-TITAN',href:'/projects/aegis-titan',note:'ملف مشروع دفاعي؛ التفاصيل الهندسية الداخلية خاصة'},
  {label:'Virtual Pentesting Lab',href:'/projects/virtual-pentesting-lab',note:'بيئة تعلم افتراضية معزولة'},
  {label:'شهادات الدفاع والأمن الطرفي',href:'/credentials',note:'مسارات تعليمية قابلة للتحقق'}
 ],
 'security-testing':[
  {label:'Vulnerability Research Lab',href:'/projects/vulnerability-research-lab',note:'مراجعة أمنية لتدفق تسجيل الدخول الموحد (SSO) وتحليله'},
  {label:'معامل الأمن التطبيقية',href:'/labs',note:'مسارات تعلم واختبار ضمن نطاقات مصرح بها'}
 ],
 networking:[
  {label:'Network Security Projects',href:'/projects/network-security-projects',note:'أعمال وتمارين أكاديمية وعملية'},
  {label:'Virtual Pentesting Lab',href:'/projects/virtual-pentesting-lab',note:'VMware · Kali Linux · بيئة معزولة'},
  {label:'شهادات الشبكات والدفاع',href:'/credentials',note:'Networking Basics وNetwork Defense'}
 ],
 systems:[
  {label:'Virtual Pentesting Lab',href:'/projects/virtual-pentesting-lab',note:'VMware · Kali Linux · Virtualization'},
  {label:'Academic OS',href:'/projects/academic-os',note:'تطبيق متعدد المنصات وبيانات محلية'}
 ],
 data:[
  {label:'Academic OS',href:'/projects/academic-os',note:'SQLite · تصميم طبقات البيانات'},
 ],
 research:[
  {label:'Vulnerability Research Lab',href:'/projects/vulnerability-research-lab',note:'بحث وتوثيق أمني تطبيقي'},
  {label:'مقترحات بحثية قيد التطوير',href:'/research',note:'أفكار ومقترحات بحثية قيد التطوير'}
 ]
};
const workflow=[{Icon:Layers3,t:'Understand',a:'فهم النظام والسياق'},{Icon:Search,t:'Investigate',a:'التحليل والفحص'},{Icon:Braces,t:'Build',a:'التطوير والتنفيذ'},{Icon:FileSearch,t:'Validate',a:'التحقق والتوثيق'}];
export default function SkillsExplorer({locale='ar'}:{locale?:'ar'|'en'}){
 const [active,setActive]=useState('all');
 const [query,setQuery]=useState('');
 const [expanded,setExpanded]=useState<string[]>(['cyber-defense','engineering']);
 const visible=useMemo(()=>domains.map(d=>({...d,skills:d.skills.filter(s=>(s.name+' '+s.note+' '+d.title+' '+d.en).toLowerCase().includes(query.trim().toLowerCase()))})).filter(d=>(active==='all'||d.id===active)&&d.skills.length>0),[active,query]);
 const total=domains.reduce((n,d)=>n+d.skills.length,0);
 const visibleSkillCount=visible.reduce((n,d)=>n+d.skills.length,0);
 useEffect(()=>{if(query.trim())setExpanded(visible.map(domain=>domain.id));},[query,visible]);
 const practical=domains.reduce((n,d)=>n+d.skills.filter(s=>s.level==='تطبيق عملي').length,0);
 const toggle=(id:string)=>setExpanded(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
 return <main className="content-page skills-page sk-page">
  <div className="sk-topline"><span>CAPABILITY MAP / 2026</span><span>ARFAT ALKAMLI <i/> TECHNICAL PROFILE</span></div>
  <section className="sk-hero"><div className="sk-hero-copy"><span className="sk-kicker">ENGINEERING · SECURITY · RESEARCH</span><h1>المهارات <em>والقدرات</em></h1><p>ملف تقني يوضح ما أطبّقه في تطوير البرمجيات والأمن السيبراني والشبكات، والأدوات التي أستخدمها في بناء الأنظمة وتحليلها وحمايتها. التركيز هنا على المهارة القابلة للتطبيق، لا على جمع أسماء التقنيات.</p><div className="sk-hero-tags"><span><Code2/> Software Engineering</span><span><ShieldCheck/> Cyber Defense</span><span><Activity/> Technical Research</span></div></div><div className="sk-hero-aside"><div className="sk-orbit"><div className="sk-orbit-core"><ShieldCheck/><b>AK</b><small>ENGINEERING</small></div><i/><i/><i/></div><span>BUILD / DEFEND / INVESTIGATE</span></div></section>
  <section className="sk-snapshot" aria-label="ملخص المهارات"><article><b>{total}</b><span>مهارة وتقنية موثقة</span></article><article><b>{domains.length}</b><span>مجالات تقنية</span></article><article><b>{practical}</b><span>تطبيق عملي مُدرج</span></article><article><b>03</b><span>مسارات عمل مترابطة</span></article></section>
  <section className="sk-section-head"><div><span>01 / CAPABILITY DIRECTORY</span><h2>دليل المهارات التفصيلي</h2><p>ابحث باسم المهارة أو الأداة، أو اختر مجالاً محدداً. اضغط على أي مجال لعرض تفاصيل التقنيات ومستوى الممارسة.</p></div><div className="sk-search" role="search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث عن لغة أو أداة أو مجال..." aria-label="ابحث عن مهارة أو أداة"/>{query&&<button type="button" onClick={()=>setQuery("")} aria-label="مسح البحث">مسح</button>}</div></section>
  <div className="sk-filters" role="group" aria-label="تصفية المجالات">{filters.map(([id,label])=><button key={id} type="button" className={active===id?'active':''} aria-pressed={active===id} onClick={()=>setActive(id)}>{label}</button>)}</div>
  <div className="sk-directory-toolbar" aria-live="polite"><span>يعرض <b>{visibleSkillCount}</b> من {total} مهارة ضمن <b>{visible.length}</b> من {domains.length} مجالات</span>{(query||active!=='all')&&<button type="button" onClick={()=>{setQuery("");setActive('all')}}>عرض جميع المهارات</button>}</div>
  <section className="sk-domain-list" aria-label="مجالات المهارات">{visible.map((d,i)=>{const Icon=d.Icon;const isOpen=expanded.includes(d.id);const panelId=`sk-domain-panel-${d.id}`;return <article className="sk-domain" key={d.id}><button className="sk-domain-toggle" type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={()=>toggle(d.id)}><span className="sk-domain-icon"><Icon/></span><span className="sk-domain-title"><small>{String(i+1).padStart(2,'0')} / {d.en}</small><b>{d.title}</b><em>{d.description}</em></span><span className="sk-domain-count">{d.skills.length} مهارة</span><ChevronDown className={isOpen?'rotated':''}/></button><div id={panelId} className="sk-skill-grid" hidden={!isOpen}>{d.skills.map(s=><div className="sk-skill" key={s.name}><div><b>{s.name}</b><span className={'sk-level '+(s.level==='تطبيق عملي'?'is-practical':s.level==='ممارسة جيدة'?'is-good':'is-learning')}>{s.level}</span></div><small>{s.note}</small></div>)}</div><div className="sk-domain-evidence"><span>أعمال وأدلة مرتبطة بالمجال</span><div>{(evidenceByDomain[d.id]||[]).map(item=><Link key={item.href+item.label} href={'/'+locale+item.href}><b>{item.label}</b><small>{item.note}</small><ArrowUpLeft/></Link>)}</div></div></article>})}{visible.length===0&&<div className="sk-empty" role="status"><p>لا توجد نتائج مطابقة. جرّب كلمة بحث أخرى أو اختر كل المجالات.</p><button type="button" onClick={()=>{setQuery('');setActive('all')}}>إعادة ضبط البحث والمجالات</button></div>}</section>
  <section className="sk-method"><div><span>02 / ENGINEERING WORKFLOW</span><h2>منهجية العمل قبل اختيار الأداة.</h2><p>لا تبدأ المعالجة باسم أداة؛ بل بفهم النظام وحدود المهمة. بعدها يأتي الفحص والتحليل، ثم التطوير أو الاستجابة، وأخيراً التحقق والتوثيق. هذه الدورة هي ما يربط البرمجة بالأمن السيبراني.</p><div className="sk-method-links"><Link href={'/'+locale+'/research'} className="sk-inline-link">مسار البحث والتطوير <ArrowUpLeft/></Link><Link href={'/'+locale+'/projects'} className="sk-inline-link">استعراض المشاريع التطبيقية <ArrowUpLeft/></Link></div></div><div className="sk-method-flow">{workflow.map(({Icon,t,a},i)=><article key={t}><span>0{i+1}</span><Icon/><b>{t}</b><small>{a}</small></article>)}</div></section>
  <section className="sk-proof"><div><BookOpenCheck/><div><span>03 / VERIFIABLE LEARNING</span><h2>التعلّم والشهادات القابلة للتحقق</h2><p>تدعم الشهادات والمسارات التعليمية بعض مجالات المعرفة، بينما يظل التطبيق والمشاريع دليلاً منفصلاً على الممارسة.</p></div></div><Link href={'/'+locale+'/credentials'}>عرض الشهادات والاعتمادات <ArrowUpLeft/></Link></section>
  <aside className="sk-note"><ShieldCheck/><p><b>مجالات الممارسة التقنية:</b> تُعرض المهارات وفق مستوى الممارسة الحالي: تطبيق عملي، ممارسة جيدة، ومعرفة وتطبيق. وتوضح المجالات كيف توظف البرمجة والأمن السيبراني والشبكات في بناء الأنظمة وتحليلها وحمايتها. تُنفذ الاختبارات الأمنية ضمن نطاقات وبيئات مصرح بها.</p></aside>
  
 </main>
}
