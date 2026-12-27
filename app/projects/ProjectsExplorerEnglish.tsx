'use client';
import {useMemo,useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {projectLifecycle,projectStageOrder} from '../../data/projects';
import type {Project,ProjectFilter} from '../../data/projects';
import {ArrowUpRight,Code2,GraduationCap,Layers3,ShieldCheck,Sparkles,ExternalLink} from 'lucide-react';
const categoryMeta={
 'cyber-defense':{label:'CYBERSECURITY',name:'Cybersecurity',Icon:ShieldCheck},
 software:{label:'SOFTWARE ENGINEERING',name:'Software engineering',Icon:Code2},
 academic:{label:'APPLIED / COLLABORATIVE',name:'Applied & collaborative',Icon:GraduationCap}
};
const artworkCells:Record<string,[number,number]>={'aegis-titan':[0,0],'cryptolab-pro':[1,0],'academic-os':[2,0],'crypto-master-enterprise':[3,0],'virtual-pentesting-lab':[2,1],'vulnerability-research-lab':[3,1],'network-security-projects':[0,2],'cybersecurity-portfolio':[1,2],'tourism-platform':[3,2]};
const artworkStyle=(slug:string)=>{const cell=artworkCells[slug]||[0,0];return {backgroundImage:"url('/projects/project-artwork.svg')",backgroundSize:'400% 300%',backgroundPosition:(cell[0]*100/3)+'% '+(cell[1]*50)+'%',backgroundRepeat:'no-repeat'};};
const projectPhotoSrc=(slug:string)=>`/projects/photos/${slug}.jpg`;
const copy:Record<string,{name?:string;label:string;summary:string;status:string;contribution:string}>={
'aegis-titan':{label:'Independent Engineering Project',summary:'A long-term independent engineering project shaped by disciplined thinking and iterative development. Presented through its professional direction and value, without internal project details.',status:'Independent project · In development',contribution:'Individually led and continuously developed.'},
'cryptolab-pro':{label:'Cryptography and analysis platform',summary:'A responsive cryptography platform featuring classical ciphers, AES-256-GCM text and binary-file encryption, SHA-256 hashing, and HMAC-SHA-256 integrity verification.',status:'PERSONAL PROJECT · PROFESSIONAL WORKSPACE',contribution:'Individually developed interface, cryptographic workflows, and analysis features. The current iteration includes classical cipher methods, AES-GCM, file encryption, hashing, and integrity verification.'},
'academic-os':{label:'Cross-platform academic assistant',summary:'A personal student-focused application designed around an offline-first approach, clean architecture, and local data storage.',status:'PERSONAL PROJECT · IN DEVELOPMENT',contribution:'Personal design and development of the application and its architecture, with functionality continuing to evolve.'},
'crypto-master-enterprise':{label:'Cipher analysis and cryptography tool',summary:'A personal desktop application for experimenting with classical and modern cryptographic algorithms and cipher analysis.',status:'PERSONAL PROJECT · IN DEVELOPMENT',contribution:'Individual development of a desktop application for cryptography experiments, cipher analysis, entropy measurement, and performance comparison.'},

'tourism-platform':{label:'Tourism content platform',summary:'A web platform for presenting tourism content, organizing pages, and improving browsing through frontend technologies.',status:'INDIVIDUAL WEB PROJECT',contribution:'Individual design and development of a tourism content interface using HTML, CSS, and JavaScript.'},
'cybersecurity-portfolio':{label:'Cybersecurity learning documentation',summary:'A personal space for organizing work, notes, experiments, and resources related to cybersecurity learning and development.',status:'PERSONAL PROJECT',contribution:'Personal organization and documentation of learning resources and experiments.'},
'virtual-pentesting-lab':{label:'Virtual penetration testing lab',summary:'An isolated virtual learning environment for practicing security assessment methods and tools against authorized training systems.',status:'PRACTICAL LEARNING LAB',contribution:'Set up and used a personal virtual environment for learning and security exercises within authorized scopes.'},
'network-security-projects':{label:'Network security projects',summary:'A collection of academic and practical exercises covering protocols, network traffic inspection, and defensive monitoring concepts.',status:'ACADEMIC & PRACTICAL WORK',contribution:'Practical network-security work covering protocols, traffic analysis, and defensive monitoring tools.'},
'vulnerability-research-lab':{label:'Security research lab',summary:'A workspace for documenting security research methods, vulnerability analysis, and application behavior reviews, including an SSO flow review in KodBox, with analysis of redirection and token-handling behavior.',status:'SECURITY RESEARCH & DOCUMENTATION',contribution:'Individual research and analysis of a single sign-on (SSO) flow, documenting technical observations and reviewing redirection and token-handling behavior.'}};
type ProjectsExplorerEnglishProps={projects:Project[];filters:ProjectFilter[];locale:'ar'|'en'};
export default function ProjectsExplorerEnglish({projects,filters,locale}:ProjectsExplorerEnglishProps){
 const [filter,setFilter]=useState<typeof filters[number]['id']>('all'),[query,setQuery]=useState(''),[sort,setSort]=useState<'stage'|'newest'|'oldest'|'name'|'name-desc'>('stage');


 const featured=projects.find(p=>p.slug==='aegis-titan'),archive=projects.filter(p=>p.slug!=='aegis-titan');
 const visible=useMemo(()=>{const q=query.trim().toLocaleLowerCase();return archive.filter(p=>(filter==='all'||p.category===filter)&&(!q||[p.name,p.label,p.summary,p.status,p.contribution,p.slug,categoryMeta[p.category].name,projectLifecycle[p.slug]?.labelEn,...p.stack,copy[p.slug]?.label,copy[p.slug]?.summary].filter(Boolean).join(' ').toLocaleLowerCase().includes(q))).sort((a,b)=>sort==='name'?a.name.localeCompare(b.name,'en'):sort==='name-desc'?b.name.localeCompare(a.name,'en'):sort==='newest'?((Date.parse(b.updatedAt??'')||0)-(Date.parse(a.updatedAt??'')||0)):sort==='oldest'?((Date.parse(a.updatedAt??'')||Number.MAX_SAFE_INTEGER)-(Date.parse(b.updatedAt??'')||Number.MAX_SAFE_INTEGER)):(projectStageOrder[projectLifecycle[a.slug]?.stage??'starting']-projectStageOrder[projectLifecycle[b.slug]?.stage??'starting']));},[archive,filter,query,sort]);
 const normalizedQuery=query.trim().toLocaleLowerCase();
 const featuredVisible=!!featured&&(filter==='all'||featured.category===filter)&&(!normalizedQuery||[featured.name,featured.label,featured.summary,featured.status,featured.contribution,featured.slug,categoryMeta[featured.category].name,projectLifecycle[featured.slug]?.labelEn,...featured.stack,copy[featured.slug]?.label,copy[featured.slug]?.summary].filter(Boolean).join(' ').toLocaleLowerCase().includes(normalizedQuery));
 
 const info=(p:Project)=>p.cmsManaged?{label:p.label,summary:p.summary,status:p.status,contribution:p.contribution}:copy[p.slug]||{label:'Technical project',summary:'A technical project documented according to its available scope and evidence.',status:p.status,contribution:p.contribution};
 return <main id="main-content" className="content-page projects-page portfolio-archive" dir="ltr">
  <section className="portfolio-archive-hero"><div className="portfolio-archive-hero-copy"><span className="portfolio-archive-eyebrow"><span/> ENGINEERING PORTFOLIO <i/> PROJECT ARCHIVE</span><h1>Engineering ideas.<br/><em>Building systems.</em></h1><p>A collection of engineering projects and practical work across cybersecurity and software development—from architecture and implementation to documentation.</p><a className="portfolio-archive-explore" href="#project-collection">Explore projects <ArrowUpRight size={16}/></a></div><div className="portfolio-archive-hero-mark" aria-hidden="true"><div className="portfolio-archive-mark-orbit orbit-a"/><div className="portfolio-archive-mark-orbit orbit-b"/><div className="portfolio-archive-mark-core"><Layers3 size={42}/><b>BUILD</b><small>ENGINEERED SYSTEMS</small></div><span className="portfolio-archive-mark-code">PA / 01</span></div><div className="portfolio-archive-hero-foot"><span>DESIGN / ENGINEERING / SECURITY</span><span>BUILDING SYSTEMS. SECURING THE FUTURE.</span></div></section>
  {featuredVisible&&featured&&<section className="portfolio-featured-project portfolio-featured-project--royal" aria-label="Featured project">
    <div className="portfolio-featured-emblem" aria-hidden="true">
      <span className="portfolio-featured-emblem-index">FLAGSHIP / 01</span>
      <div className="portfolio-featured-emblem-mark" style={artworkStyle('aegis-titan')}/>
      <strong>AEGIS-TITAN</strong>
      <small>INDEPENDENT ENGINEERING</small>
    </div>
    <div className="portfolio-featured-copy">
      <div className="portfolio-featured-overline"><Sparkles size={14}/> PROJECT SPOTLIGHT <span>01 / 01</span></div>
      <div className="portfolio-featured-status"><i/>{info(featured).status}</div>
      <h2>{featured.name}</h2>
      <h3>{info(featured).label}</h3>
      <p>{info(featured).summary}</p>
      <div className="portfolio-featured-footer">
        <span>PROJECT INITIATOR &amp; LEAD<br/><b>ARFAT ALKAMLI</b></span>
        <Link href={'/'+locale+'/projects/aegis-titan'}>Explore project <ArrowUpRight size={16}/></Link>
      </div>
    </div>
  </section>}
  <section className="portfolio-archive-collection" id="project-collection"><div className="portfolio-archive-section-heading"><div><span>THE WORK / SELECTED PROJECTS</span><h2>Projects & engineering work</h2><p>Explore projects by domain and open each profile for its engineering details.</p></div><div className="portfolio-archive-count"><strong>{(visible.length+(featuredVisible?1:0)).toString().padStart(2,'0')}</strong><small>PROJECTS</small></div></div>
  <div className="portfolio-archive-filters" role="group" aria-label="Filter projects">{filters.map(f=><button key={f.id} onClick={()=>setFilter(f.id)} className={filter===f.id?'selected':''} aria-pressed={filter===f.id}>{locale==='en'?f.labelEn:f.labelAr}<span>{f.id==='all'?projects.length:projects.filter(p=>p.category===f.id).length}</span></button>)}</div>
  <div className="portfolio-project-tools" dir="ltr"><div className="portfolio-project-search"><input aria-label="Search projects" type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search by project, technology, status, or domain..."/>{query&&<button type="button" onClick={()=>setQuery('')} aria-label="Clear search">×</button>}<Code2 size={17} aria-hidden="true"/></div><label className="portfolio-project-sort"><span>Sort results</span><select value={sort} onChange={event=>setSort(event.target.value as typeof sort)}><option value="stage">Project stage</option><option value="newest">Date: newest first</option><option value="oldest">Date: oldest first</option><option value="name">Name: A to Z</option><option value="name-desc">Name: Z to A</option></select></label>{(query||filter!=='all'||sort!=='stage')&&<button type="button" className="portfolio-project-reset" onClick={()=>{setQuery('');setFilter('all');setSort('stage')}}>Reset search & filters</button>}</div><p className="portfolio-project-results" aria-live="polite">Showing {visible.length+(featuredVisible?1:0)} of {projects.length} projects</p>
  <div className="project-directory-list">{visible.map((p,i)=>{const meta=categoryMeta[p.category],details=info(p);return <Link className="project-directory-row" key={p.slug} href={'/'+locale+'/projects/'+p.slug}><div className="project-directory-visual" aria-hidden="true"><span className="project-directory-photo"><Image src={projectPhotoSrc(p.slug)} alt="" fill sizes="(max-width:520px) 106px, (max-width:760px) 148px, 184px" /></span><span className="project-directory-visual-index">{String(i+1).padStart(2,'0')}</span><small>{meta.label}</small></div><div className="project-directory-content"><div className="project-directory-topline"><span className="project-directory-category">{meta.name}</span><span className="project-directory-status"><i/>{projectLifecycle[p.slug]?.labelEn??details.status}</span></div><h3>{details.name||p.name}</h3><b className="project-directory-label">{details.label}</b><p>{details.summary}</p><div className="project-directory-meta"><span>{p.repository?'Source repository':'Project profile'}</span>{p.stack.length>0&&<span>{p.stack.length} documented technologies</span>}</div><div className="project-directory-bottom"><div className="project-directory-tags">{p.stack.slice(0,5).map(x=><span key={x}>{x}</span>)}{p.stack.length>5&&<span>+{p.stack.length-5}</span>}</div><span className="project-directory-open-label">Open project profile <ArrowUpRight size={15}/></span></div></div></Link>})}</div>
  {visible.length===0&&!featuredVisible&&<div className="portfolio-archive-empty">No projects match your search or filters. Try another query or reset the filters. <button type="button" className="portfolio-project-reset" onClick={()=>{setQuery('');setFilter('all');setSort('stage')}}>Reset search &amp; filters</button></div>}</section>
  
 </main>;
}
