'use client';
import {useMemo,useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {projectLifecycle,projectStageOrder} from '../../data/projects';
import type {Project,ProjectFilter} from '../../data/projects';
import {
  ArrowUpLeft,ArrowUpRight,Code2,
  GraduationCap,Layers3,ShieldCheck,Sparkles,ExternalLink
} from 'lucide-react';

const categoryMeta={
  'cyber-defense':{label:'CYBERSECURITY',name:'الأمن السيبراني',Icon:ShieldCheck},
  software:{label:'SOFTWARE ENGINEERING',name:'هندسة البرمجيات',Icon:Code2},
  academic:{label:'APPLIED / COLLABORATIVE',name:'تطبيقي وتعاوني',Icon:GraduationCap}
};
const artworkCells:Record<string,[number,number]>={'aegis-titan':[0,0],'cryptolab-pro':[1,0],'academic-os':[2,0],'crypto-master-enterprise':[3,0],'virtual-pentesting-lab':[2,1],'vulnerability-research-lab':[3,1],'network-security-projects':[0,2],'cybersecurity-portfolio':[1,2],'tourism-platform':[3,2]};
const artworkStyle=(slug:string)=>{const cell=artworkCells[slug]||[0,0];return {backgroundImage:"url('/projects/project-artwork.svg')",backgroundSize:'400% 300%',backgroundPosition:(cell[0]*100/3)+'% '+(cell[1]*50)+'%',backgroundRepeat:'no-repeat'};};
const projectPhotoSrc=(slug:string)=>`/projects/photos/${slug}.jpg`;

type ProjectsPageProps={projects:Project[];filters:ProjectFilter[];locale:'ar'|'en'};
export default function ProjectsPage({projects,filters,locale}:ProjectsPageProps){
  const [filter,setFilter]=useState<ProjectFilter['id']>('all');
  const [query,setQuery]=useState('');
  const [sort,setSort]=useState<'stage'|'newest'|'oldest'|'name'|'name-desc'>('stage');

  const featured=projects.find(p=>p.slug==='aegis-titan');
  const archive=projects.filter(p=>p.slug!=='aegis-titan');
  const visible=useMemo(()=>{const q=query.trim().toLocaleLowerCase();return archive.filter(p=>(filter==='all'||p.category===filter)&&(!q||[p.name,p.label,p.summary,p.status,p.contribution,p.slug,categoryMeta[p.category].name,projectLifecycle[p.slug]?.labelAr,...p.stack].filter(Boolean).join(' ').toLocaleLowerCase().includes(q))).sort((a,b)=>sort==='name'?a.name.localeCompare(b.name,'en'):sort==='name-desc'?b.name.localeCompare(a.name,'en'):sort==='newest'?((Date.parse(b.updatedAt??'')||0)-(Date.parse(a.updatedAt??'')||0)):sort==='oldest'?((Date.parse(a.updatedAt??'')||Number.MAX_SAFE_INTEGER)-(Date.parse(b.updatedAt??'')||Number.MAX_SAFE_INTEGER)):(projectStageOrder[projectLifecycle[a.slug]?.stage??'starting']-projectStageOrder[projectLifecycle[b.slug]?.stage??'starting']));},[archive,filter,query,sort]);
  const normalizedQuery=query.trim().toLocaleLowerCase();
  const featuredVisible=!!featured&&(filter==='all'||featured.category===filter)&&(!normalizedQuery||[featured.name,featured.label,featured.summary,featured.status,featured.contribution,featured.slug,categoryMeta[featured.category].name,projectLifecycle[featured.slug]?.labelAr,...featured.stack].filter(Boolean).join(' ').toLocaleLowerCase().includes(normalizedQuery));

  return <main id="main-content" className="content-page projects-page portfolio-archive">
    <section className="portfolio-archive-hero">
      <div className="portfolio-archive-hero-copy">
        <span className="portfolio-archive-eyebrow"><span/> ENGINEERING PORTFOLIO <i/> PROJECT ARCHIVE</span>
        <h1>هندسة الأفكار.<br/><em>بناء الأنظمة.</em></h1>
        <p>مساحة تجمع مشاريع هندسية وتجارب تطبيقية في الأمن السيبراني وتطوير البرمجيات؛ من الرؤية المعمارية إلى بناء الحلول وتوثيقها.</p>
        <a className="portfolio-archive-explore" href="#project-collection">استكشف المشاريع ↖</a>
      </div>
      <div className="portfolio-archive-hero-mark" aria-hidden="true">
        <div className="portfolio-archive-mark-orbit orbit-a"/>
        <div className="portfolio-archive-mark-orbit orbit-b"/>
        <div className="portfolio-archive-mark-core"><Layers3 size={42}/><b>BUILD</b><small>ENGINEERED SYSTEMS</small></div>
        <span className="portfolio-archive-mark-code">PA / 01</span>
      </div>
      <div className="portfolio-archive-hero-foot"><span>DESIGN / ENGINEERING / SECURITY</span><span dir="ltr">BUILDING SYSTEMS. SECURING THE FUTURE.</span></div>
    </section>

    {featuredVisible&&featured&&<section className="portfolio-featured-project portfolio-featured-project--royal" aria-label="المشروع الأبرز">
      <div className="portfolio-featured-emblem" aria-hidden="true">
        <span className="portfolio-featured-emblem-index">FLAGSHIP / 01</span>
        <div className="portfolio-featured-emblem-mark" style={artworkStyle('aegis-titan')}/>
        <strong>AEGIS-TITAN</strong>
        <small>INDEPENDENT ENGINEERING</small>
      </div>
      <div className="portfolio-featured-copy">
        <div className="portfolio-featured-overline"><Sparkles size={14}/> المشروع الأبرز <span>01 / FEATURED</span></div>
        <div className="portfolio-featured-status"><i/>{featured.status}</div>
        <h2>{featured.name}</h2>
        <h3>{featured.label}</h3>
        <p>{featured.summary}</p>
        <div className="portfolio-featured-footer">
          <span>المؤسس والمطوّر<br/><b>ARFAT ALKAMLI</b></span>
          <Link href={'/'+locale+'/projects/aegis-titan'}>استكشف المشروع <ArrowUpLeft size={16}/></Link>
        </div>
      </div>
    </section>}

    <section className="portfolio-archive-collection" id="project-collection">
      <div className="portfolio-archive-section-heading">
        <div><span>THE WORK / SELECTED PROJECTS</span><h2>المشاريع والأعمال الهندسية</h2><p>اختر المجال لاستعراض المشاريع وفتح ملفاتها الهندسية والتقنية.</p></div>
        <div className="portfolio-archive-count"><strong>{(visible.length+(featuredVisible?1:0)).toString().padStart(2,'0')}</strong><small>PROJECTS</small></div>
      </div>
      <div className="portfolio-archive-filters" role="group" aria-label="تصفية المشاريع">
        {filters.map(f=><button key={f.id} onClick={()=>setFilter(f.id)} className={filter===f.id?'selected':''} aria-pressed={filter===f.id}>{locale==='en'?f.labelEn:f.labelAr}<span>{f.id==='all'?projects.length:projects.filter(p=>p.category===f.id).length}</span></button>)}
      </div>
      <div className="portfolio-project-tools" dir="rtl">
        <div className="portfolio-project-search">
          
          <input aria-label="البحث في المشاريع" type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="ابحث باسم المشروع أو التقنية أو المجال..." />{query&&<button type="button" onClick={()=>setQuery('')} aria-label="مسح البحث">×</button>}
          <Code2 size={17} aria-hidden="true"/>
        </div>
        <label className="portfolio-project-sort"><span>ترتيب النتائج</span><select value={sort} onChange={event=>setSort(event.target.value as typeof sort)}><option value="stage">حسب مرحلة العمل</option><option value="newest">التاريخ: الأحدث أولاً</option><option value="oldest">التاريخ: الأقدم أولاً</option><option value="name">الاسم: أ إلى ي</option><option value="name-desc">الاسم: ي إلى أ</option></select></label>
        {(query||filter!=='all'||sort!=='stage')&&<button type="button" className="portfolio-project-reset" onClick={()=>{setQuery('');setFilter('all');setSort('stage')}}>إعادة ضبط البحث والتصفية</button>}
      </div>
      <p className="portfolio-project-results" aria-live="polite">يعرض {visible.length+(featuredVisible?1:0)} من {projects.length} مشروعًا</p>
      <div className="project-directory-list">
        {visible.map((p,i)=>{
          const meta=categoryMeta[p.category];
          return <Link className="project-directory-row" key={p.slug} href={'/'+locale+'/projects/'+p.slug}>
            <div className="project-directory-visual" aria-hidden="true"><span className="project-directory-photo"><Image src={projectPhotoSrc(p.slug)} alt="" fill sizes="(max-width:520px) 106px, (max-width:760px) 148px, 184px" /></span><span className="project-directory-visual-index">{String(i+1).padStart(2,'0')}</span><small>{meta.label}</small></div>
            <div className="project-directory-content">
              <div className="project-directory-topline"><span className="project-directory-category">{meta.name}</span><span className="project-directory-status"><i/>{projectLifecycle[p.slug]?.labelAr??p.status}</span></div>
              <h3>{p.name}</h3><b className="project-directory-label">{p.label}</b><p>{p.summary}</p>
              <div className="project-directory-meta"><span>{p.repository?'مستودع المشروع':'ملف المشروع'}</span>{p.stack.length>0&&<span>{p.stack.length} تقنيات موثقة</span>}</div>
              <div className="project-directory-bottom"><div className="project-directory-tags">{p.stack.slice(0,5).map(x=><span key={x}>{x}</span>)}{p.stack.length>5&&<span>+{p.stack.length-5}</span>}</div><span className="project-directory-open-label">فتح ملف المشروع <ArrowUpLeft size={15}/></span></div>
            </div>
          </Link>;
        })}
      </div>
      {visible.length===0&&!featuredVisible&&<div className="portfolio-archive-empty">لا توجد مشاريع تطابق البحث أو عوامل التصفية الحالية. جرّب تعديل عبارة البحث أو إعادة ضبط التصفية. <button type="button" className="portfolio-project-reset" onClick={()=>{setQuery('');setFilter('all');setSort('stage')}}>إعادة ضبط البحث والتصفية</button></div>}
      
    </section>



  </main>;
}
