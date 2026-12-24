"use client";
import {useEffect,useMemo,useState} from 'react';
import Link from 'next/link';
import {ArrowUpRight,Braces,Code2,Database,Network,Search,ShieldCheck,Workflow,Layers3,FileSearch,Activity,ChevronDown,ScanSearch,Server,BookOpenCheck} from 'lucide-react';
import type {LucideIcon} from 'lucide-react';
import {skillDomainsEn,type EnglishSkillLevel,type SkillIconKey} from '../../data/skills-directory';
type Level=EnglishSkillLevel;
type Skill={name:string;level:Level;note:string};
type Domain={id:string;title:string;description:string;icon:SkillIconKey;Icon:LucideIcon;skills:Skill[]};
const domainIcons:Record<SkillIconKey,LucideIcon>={code:Code2,shield:ShieldCheck,scan:ScanSearch,network:Network,server:Server,database:Database,workflow:Workflow};
const domains:Domain[]=skillDomainsEn.map(domain=>({...domain,Icon:domainIcons[domain.icon]}));
const filters=[['all','All (44)'],['engineering','Software'],['cyber-defense','Defense & SOC'],['security-testing','Security testing'],['networking','Networking'],['systems','Systems'],['data','Databases'],['research','Analysis & research']];
const evidenceByDomain:Record<string,{label:string;href:string;note:string}[]> = {
 engineering:[
  {label:'CryptoLab-Pro',href:'/projects/cryptolab-pro',note:'JavaScript · Web Crypto API · cryptography and analysis'},
  {label:'Academic OS',href:'/projects/academic-os',note:'Flutter · Dart · SQLite · in development'},
  {label:'CyberKey Suite Enterprise',href:'/projects/crypto-master-enterprise',note:'Python · desktop cryptography and analysis application · in development'}
 ],
 'cyber-defense':[
  {label:'AEGIS-TITAN',href:'/projects/aegis-titan',note:'Defensive project profile; internal engineering details are private'},
  {label:'Virtual Pentesting Lab',href:'/projects/virtual-pentesting-lab',note:'Isolated virtual learning environment'},
  {label:'Defense and endpoint credentials',href:'/credentials',note:'Verifiable learning credentials'}
 ],
 'security-testing':[
  {label:'Vulnerability Research Lab',href:'/projects/vulnerability-research-lab',note:'Security review and analysis of a single sign-on (SSO) flow'},
  {label:'Applied security labs',href:'/labs',note:'Learning and testing tracks within authorized scope'}
 ],
 networking:[
  {label:'Network Security Projects',href:'/projects/network-security-projects',note:'Academic and practical exercises'},
  {label:'Virtual Pentesting Lab',href:'/projects/virtual-pentesting-lab',note:'VMware · Kali Linux · isolated environment'},
  {label:'Networking credentials',href:'/credentials',note:'Networking Basics and Network Defense'}
 ],
 systems:[
  {label:'Virtual Pentesting Lab',href:'/projects/virtual-pentesting-lab',note:'VMware · Kali Linux · virtualization'},
  {label:'Academic OS',href:'/projects/academic-os',note:'Cross-platform application and local data'}
 ],
 data:[
  {label:'Academic OS',href:'/projects/academic-os',note:'SQLite · data-layer design'},
 ],
 research:[
  {label:'Vulnerability Research Lab',href:'/projects/vulnerability-research-lab',note:'Applied security research and documentation'},
  {label:'Research proposals in development',href:'/research',note:'Research ideas and proposals in development'}
 ]
};
const workflow=[{Icon:Layers3,title:'Understand',detail:'Understand the system and its context'},{Icon:Search,title:'Investigate',detail:'Analyze and examine'},{Icon:Braces,title:'Build',detail:'Develop and implement'},{Icon:FileSearch,title:'Validate',detail:'Verify and document'}];
export default function SkillsExplorerEnglish({locale='en'}:{locale?:'ar'|'en'}){
 const [active,setActive]=useState('all'),[query,setQuery]=useState(''),[expanded,setExpanded]=useState<string[]>(['cyber-defense','engineering']);
 const visible=useMemo(()=>domains.map(d=>({...d,skills:d.skills.filter(s=>(s.name+' '+s.note+' '+d.title).toLowerCase().includes(query.trim().toLowerCase()))})).filter(d=>(active==='all'||d.id===active)&&d.skills.length>0),[active,query]);
 const total=domains.reduce((n,d)=>n+d.skills.length,0),practical=domains.reduce((n,d)=>n+d.skills.filter(s=>s.level==='Practical use').length,0);
 const visibleSkillCount=visible.reduce((n,d)=>n+d.skills.length,0);
 useEffect(()=>{if(query.trim())setExpanded(visible.map(domain=>domain.id));},[query,visible]);
 const toggle=(id:string)=>setExpanded(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
 return <main className="content-page skills-page sk-page" dir="ltr">
  <div className="sk-topline"><span>CAPABILITY MAP / 2026</span><span>ARFAT ALKAMLI <i/> TECHNICAL PROFILE</span></div>
  <section className="sk-hero"><div className="sk-hero-copy"><span className="sk-kicker">ENGINEERING · SECURITY · RESEARCH</span><h1>Skills <em>& Capabilities</em></h1><p>A technical profile of the skills I apply across software development, cybersecurity, networking, and systems. The focus is on practical use—not collecting technology names.</p><div className="sk-hero-tags"><span><Code2/> Software Engineering</span><span><ShieldCheck/> Cyber Defense</span><span><Activity/> Technical Research</span></div></div><div className="sk-hero-aside"><div className="sk-orbit"><div className="sk-orbit-core"><ShieldCheck/><b>AK</b><small>ENGINEERING</small></div><i/><i/><i/></div><span>BUILD / DEFEND / INVESTIGATE</span></div></section>
  <section className="sk-snapshot" aria-label="Skills summary"><article><b>{total}</b><span>Listed skills & technologies</span></article><article><b>{domains.length}</b><span>Technical domains</span></article><article><b>{practical}</b><span>Items marked practical use</span></article><article><b>03</b><span>Connected workstreams</span></article></section>
  <section className="sk-section-head"><div><span>01 / CAPABILITY DIRECTORY</span><h2>Detailed skills directory</h2><p>Search by skill or tool, or select a domain. Expand any domain to review technologies and practice levels.</p></div><div className="sk-search" role="search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search a language, tool, or domain..." aria-label="Search skills or tools"/>{query&&<button type="button" onClick={()=>setQuery("")} aria-label="Clear search">Clear</button>}</div></section>
  <div className="sk-filters" role="group" aria-label="Filter domains">{filters.map(([id,label])=><button key={id} type="button" className={active===id?'active':''} aria-pressed={active===id} onClick={()=>setActive(id)}>{label}</button>)}</div>
  <div className="sk-directory-toolbar" aria-live="polite"><span>Showing <b>{visibleSkillCount}</b> of {total} skills across <b>{visible.length}</b> of {domains.length} domains</span>{(query||active!=='all')&&<button type="button" onClick={()=>{setQuery("");setActive('all')}}>Show all skills</button>}</div>
  <section className="sk-domain-list" aria-label="Skill domains">{visible.map((d,i)=>{const Icon=d.Icon,isOpen=expanded.includes(d.id);const panelId=`sk-domain-panel-${d.id}`;return <article className="sk-domain" key={d.id}><button className="sk-domain-toggle" type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={()=>toggle(d.id)}><span className="sk-domain-icon"><Icon/></span><span className="sk-domain-title"><small>{String(i+1).padStart(2,'0')} / {d.title.toUpperCase()}</small><b>{d.title}</b><em>{d.description}</em></span><span className="sk-domain-count">{d.skills.length} skills</span><ChevronDown className={isOpen?'rotated':''}/></button><div id={panelId} className="sk-skill-grid" hidden={!isOpen}>{d.skills.map(s=><div className="sk-skill" key={s.name}><div><b>{s.name}</b><span className={'sk-level '+(s.level==='Practical use'?'is-practical':s.level==='Developing practice'?'is-good':'is-learning')}>{s.level}</span></div><small>{s.note}</small></div>)}</div><div className="sk-domain-evidence"><span>RELATED WORK & EVIDENCE</span><div>{(evidenceByDomain[d.id]||[]).map(item=><Link key={item.href+item.label} href={'/'+locale+item.href}><b>{item.label}</b><small>{item.note}</small><ArrowUpRight/></Link>)}</div></div></article>})}{visible.length===0&&<div className="sk-empty" role="status"><p>No matching results. Try another search term or select all areas.</p><button type="button" onClick={()=>{setQuery('');setActive('all')}}>Reset search and domains</button></div>}</section>
  <section className="sk-method"><div><span>02 / ENGINEERING WORKFLOW</span><h2>Method before tools.</h2><p>Work begins by understanding the system and the task boundaries—not by choosing a tool. Investigation comes next, followed by implementation or response, and finally verification and documentation. This cycle connects software engineering with cybersecurity.</p><div className="sk-method-links"><Link href={'/'+locale+'/research'} className="sk-inline-link">Research & development <ArrowUpRight/></Link><Link href={'/'+locale+'/projects'} className="sk-inline-link">Browse applied projects <ArrowUpRight/></Link></div></div><div className="sk-method-flow">{workflow.map(({Icon,title,detail},i)=><article key={title}><span>0{i+1}</span><Icon/><b>{title}</b><small>{detail}</small></article>)}</div></section>
  <section className="sk-proof"><div><BookOpenCheck/><div><span>03 / VERIFIABLE LEARNING</span><h2>Credentials and verifiable learning</h2><p>Credentials support selected areas of knowledge, while practical work and projects remain separate evidence of application.</p></div></div><Link href={'/'+locale+'/credentials'}>View credentials <ArrowUpRight/></Link></section>
  <aside className="sk-note"><ShieldCheck/><p><b>Technical practice areas:</b> Skills are organized by current practice level: Practical use, Developing practice, and Learning & application. The directory shows how software development, cybersecurity, and networking are applied to build, analyze, and secure systems. Security testing is conducted within authorized scopes and environments.</p></aside>
  
 </main>;
}
