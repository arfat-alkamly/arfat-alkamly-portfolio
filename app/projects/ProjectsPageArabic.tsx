'use client';
import {useEffect,useMemo,useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {projectLifecycle,projectStageOrder} from '../../data/projects';
import type {Project,ProjectFilter,ProjectStage} from '../../data/projects';
import {
  ArrowUpLeft,ArrowUpRight,Code2,FolderGit2,
  GraduationCap,Layers3,ShieldCheck,Sparkles,X,ExternalLink,Terminal,GitBranch,FileText,ArrowUpRight as ArrowRightIcon
} from 'lucide-react';

const categoryMeta={
  'cyber-defense':{label:'CYBERSECURITY',name:'الأمن السيبراني',Icon:ShieldCheck},
  software:{label:'SOFTWARE ENGINEERING',name:'هندسة البرمجيات',Icon:Code2},
  academic:{label:'ACADEMIC / COLLABORATIVE',name:'أكاديمي وتعاوني',Icon:GraduationCap}
};

type ProjectsPageProps={projects:Project[];filters:ProjectFilter[];locale:'ar'|'en'};
export default function ProjectsPage({projects,filters,locale}:ProjectsPageProps){
  const [filter,setFilter]=useState<ProjectFilter['id']>('all');
  const [query,setQuery]=useState('');
  const [sort,setSort]=useState<'readiness'|'newest'|'oldest'|'name'|'name-desc'>('readiness');
  const [stageFilter,setStageFilter]=useState<'all'|ProjectStage>('all');
  const [selectedProject,setSelectedProject]=useState<Project|null>(null);
  useEffect(()=>{if(!selectedProject)return;const previous=document.activeElement instanceof HTMLElement?document.activeElement:null;const oldOverflow=document.body.style.overflow;document.body.style.overflow='hidden';const dialog=document.querySelector<HTMLElement>('.project-modal[role="dialog"]');dialog?.querySelector<HTMLElement>('.project-modal-close')?.focus();const onKeyDown=(event:KeyboardEvent)=>{if(event.key==='Escape'){event.preventDefault();setSelectedProject(null);return}if(event.key==='Tab'&&dialog){const items=Array.from(dialog.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(item=>!item.hasAttribute('hidden'));if(!items.length){event.preventDefault();dialog.focus();return}const first=items[0],last=items[items.length-1];if(event.shiftKey&&(document.activeElement===first||!dialog.contains(document.activeElement))){event.preventDefault();last.focus()}else if(!event.shiftKey&&(document.activeElement===last||!dialog.contains(document.activeElement))){event.preventDefault();first.focus()}}};window.addEventListener('keydown',onKeyDown);return()=>{document.body.style.overflow=oldOverflow;window.removeEventListener('keydown',onKeyDown);if(previous?.isConnected)previous.focus()}},[selectedProject]);
  const featured=projects.find(p=>p.slug==='aegis-titan');
  const archive=projects.filter(p=>p.slug!=='aegis-titan');
  const visible=useMemo(()=>{const q=query.trim().toLocaleLowerCase();return archive.filter(p=>(filter==='all'||p.category===filter)&&(stageFilter==='all'||projectLifecycle[p.slug]?.stage===stageFilter)&&(!q||[p.name,p.label,p.summary,p.status,p.contribution,p.slug,...p.stack].join(' ').toLocaleLowerCase().includes(q))).sort((a,b)=>sort==='name'?a.name.localeCompare(b.name,'en'):sort==='name-desc'?b.name.localeCompare(a.name,'en'):sort==='newest'?((Date.parse(b.updatedAt??'')||0)-(Date.parse(a.updatedAt??'')||0)):sort==='oldest'?((Date.parse(a.updatedAt??'')||Number.MAX_SAFE_INTEGER)-(Date.parse(b.updatedAt??'')||Number.MAX_SAFE_INTEGER)):(projectStageOrder[projectLifecycle[a.slug]?.stage??'starting']-projectStageOrder[projectLifecycle[b.slug]?.stage??'starting']));},[archive,filter,query,sort,stageFilter]);
  const normalizedQuery=query.trim().toLocaleLowerCase();
  const featuredVisible=!!featured&&(filter==='all'||featured.category===filter)&&(stageFilter==='all'||projectLifecycle[featured.slug]?.stage===stageFilter)&&(!normalizedQuery||[featured.name,featured.label,featured.summary,featured.status,featured.contribution,featured.slug,...featured.stack].join(' ').toLocaleLowerCase().includes(normalizedQuery));
  const repositoryCount=projects.filter(p=>p.repository).length;
  const collaborativeCount=projects.filter(p=>p.status.includes('تعاوني')).length;

  return <main className="content-page projects-page portfolio-archive">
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

    <section className="portfolio-archive-metrics" aria-label="ملخص المشاريع">
      <div><span className="portfolio-archive-metric-icon"><FolderGit2 size={18}/></span><strong>{projects.length.toString().padStart(2,'0')}</strong><small>مشروع في الأرشيف</small></div>
      <div><span className="portfolio-archive-metric-icon"><Code2 size={18}/></span><strong>{repositoryCount.toString().padStart(2,'0')}</strong><small>مستودع مرتبط</small></div>
      <div><span className="portfolio-archive-metric-icon"><GraduationCap size={18}/></span><strong>{collaborativeCount.toString().padStart(2,'0')}</strong><small>مشاريع تعاونية</small></div>
      <div><span className="portfolio-archive-metric-icon"><ShieldCheck size={18}/></span><strong>{new Set(projects.map(p=>p.category)).size.toString().padStart(2,'0')}</strong><small>مجالات عمل رئيسية</small></div>
    </section>

    {featuredVisible&&featured&&<section className="portfolio-featured-project">
      <div className="portfolio-featured-visual">
        <div className="portfolio-featured-visual-grid"/>
        <div className="portfolio-featured-orbit featured-orbit-one"/>
        <div className="portfolio-featured-orbit featured-orbit-two"/>
        <div className="portfolio-featured-shield"><ShieldCheck size={74} strokeWidth={1}/><span>AEGIS</span><small>SOVEREIGN DEFENSE</small></div>
        <span className="portfolio-featured-visual-index">AT / 09</span>
        <span className="portfolio-featured-visual-caption">PRIVATE ENGINEERING ECOSYSTEM</span>
      </div>
      <div className="portfolio-featured-copy">
        <div className="portfolio-featured-overline"><Sparkles size={14}/> FEATURED ENGINEERING SYSTEM <span>01 / 01</span></div>
        <div className="portfolio-featured-status"><i/>{featured.status}</div>
        <h2>{featured.name}</h2>
        <h3>{featured.label}</h3>
        <p>{featured.summary}</p>
        <div className="portfolio-featured-tags">{featured.stack.slice(0,4).map(x=><span key={x}>{x}</span>)}</div>
        <div className="portfolio-featured-footer">
          <span>FOUNDER &amp; LEAD SYSTEMS ARCHITECT<br/><b>ARFAT ALKAMLI</b></span>
          <button type="button" onClick={()=>setSelectedProject(featured)}>استكشف المنظومة <ArrowUpLeft size={17}/></button><Link href={'/'+locale+'/projects/aegis-titan'}>الملف الهندسي ↖</Link>
        </div>
      </div>
    </section>}

    {featuredVisible&&<section className="portfolio-aegis-gallery" aria-labelledby="aegis-gallery-title">
      <div className="portfolio-aegis-gallery-heading">
        <div><span>AEGIS-TITAN / VISUAL ENGINEERING NOTES</span><h2 id="aegis-gallery-title">لمحة عن التصور الهندسي</h2><p>مخططات توضيحية عالية المستوى تساعد على فهم مجالات المنظومة؛ ولا تمثل واجهات تشغيل فعلية أو كشفًا للبنية الداخلية.</p></div>
        <span className="portfolio-aegis-gallery-index">VISUAL ARCHIVE / 03</span>
      </div>
      <div className="portfolio-aegis-gallery-grid">
        <article className="portfolio-aegis-visual-card">
          <div className="portfolio-aegis-visual-frame"><Image src="/images/aegis/defensive-command-environment.svg" alt="تصور توضيحي لبيئة القيادة الدفاعية في AEGIS-TITAN" fill sizes="(max-width: 650px) 92vw, (max-width: 1000px) 45vw, 30vw" /></div>
          <div><span>01 / COMMAND ENVIRONMENT</span><h3>بيئة القيادة الدفاعية</h3><p>تصور بصري لمشهد عمليات دفاعية ومتابعة الإشارات.</p></div>
        </article>
        <article className="portfolio-aegis-visual-card">
          <div className="portfolio-aegis-visual-frame"><Image src="/images/aegis/defense-domain.svg" alt="مخطط توضيحي لمجالات الدفاع السيبراني" fill sizes="(max-width: 650px) 92vw, (max-width: 1000px) 45vw, 30vw" /></div>
          <div><span>02 / DEFENSE DOMAINS</span><h3>مجالات الدفاع السيبراني</h3><p>عرض مفاهيمي للمجالات الدفاعية التي تتكامل ضمن الرؤية العامة.</p></div>
        </article>
        <article className="portfolio-aegis-visual-card">
          <div className="portfolio-aegis-visual-frame"><Image src="/images/aegis/enterprise-operations.svg" alt="تصور توضيحي للعمليات المؤسسية" fill sizes="(max-width: 650px) 92vw, (max-width: 1000px) 45vw, 30vw" /></div>
          <div><span>03 / ENTERPRISE OPERATIONS</span><h3>العمليات المؤسسية</h3><p>تصور للعلاقة بين الرؤية التشغيلية والتنظيم المؤسسي.</p></div>
        </article>
      </div>
      <Link href={'/'+locale+'/projects/aegis-titan'} className="portfolio-aegis-gallery-link">استعراض الملف الهندسي الكامل لـ AEGIS-TITAN <ArrowUpLeft size={16}/></Link>
    </section>}

    <section className="portfolio-archive-collection" id="project-collection">
      <div className="portfolio-archive-section-heading">
        <div><span>THE WORK / SELECTED PROJECTS</span><h2>المشاريع والأعمال الهندسية</h2><p>استعرض الأعمال بحسب المجال، مع توضيح طبيعة كل مشروع وحالته ومصادره المتاحة.</p></div>
        <div className="portfolio-archive-count"><strong>{(visible.length+(featuredVisible?1:0)).toString().padStart(2,'0')}</strong><small>PROJECTS</small></div>
      </div>
      <div className="portfolio-archive-filters" role="group" aria-label="تصفية المشاريع">
        {filters.map(f=><button key={f.id} onClick={()=>setFilter(f.id)} className={filter===f.id?'selected':''} aria-pressed={filter===f.id}>{locale==='en'?f.labelEn:f.labelAr}<span>{f.id==='all'?projects.length:archive.filter(p=>p.category===f.id).length+(f.id==='cyber-defense'&&featured?1:0)}</span></button>)}
      </div>
      <div className="portfolio-project-tools" dir="rtl">
        <label className="portfolio-project-search">
          <span className="sr-only">البحث في المشاريع</span>
          <input type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="ابحث باسم المشروع أو التقنية أو المجال..." />{query&&<button type="button" onClick={()=>setQuery('')} aria-label="مسح البحث">×</button>}
          <Code2 size={17} aria-hidden="true"/>
        </label>
        <label className="portfolio-project-sort"><span>ترتيب النتائج</span><select value={sort} onChange={event=>setSort(event.target.value as typeof sort)}><option value="readiness">حسب جاهزية المشروع</option><option value="newest">التاريخ: الأحدث أولاً</option><option value="oldest">التاريخ: الأقدم أولاً</option><option value="name">الاسم: أ إلى ي</option><option value="name-desc">الاسم: ي إلى أ</option></select></label>
        <div className="portfolio-stage-filters" role="group" aria-label="تصنيف المشاريع حسب الجاهزية"><span>تصنيف الجاهزية</span><div>{([{id:'all',label:'كل المشاريع'},{id:'starting',label:'مبتدئ'},{id:'in-progress',label:'قيد التنفيذ'},{id:'completed',label:'منجز'}] as const).map(stage=><button key={stage.id} type="button" className={stageFilter===stage.id?'selected':''} aria-pressed={stageFilter===stage.id} onClick={()=>setStageFilter(stage.id)}>{stage.label}<small>{stage.id==='all'?projects.length:projects.filter(p=>projectLifecycle[p.slug]?.stage===stage.id).length}</small></button>)}</div></div>
        {(query||filter!=='all'||stageFilter!=='all'||sort!=='readiness')&&<button type="button" className="portfolio-project-reset" onClick={()=>{setQuery('');setFilter('all');setStageFilter('all');setSort('readiness')}}>إعادة ضبط البحث والتصفية</button>}
      </div>
      <p className="portfolio-project-results" aria-live="polite">يعرض {visible.length+(featuredVisible?1:0)} من {projects.length} مشروعًا</p>
      <div className="project-directory-list">
        {visible.map((p,i)=>{
          const meta=categoryMeta[p.category];
          const Icon=meta.Icon;
          return <article className="project-directory-row" key={p.slug}>
            <div className="project-directory-visual" aria-hidden="true"><span className="project-directory-visual-index">{String(i+1).padStart(2,'0')}</span><span className="project-directory-visual-icon"><Icon size={34} strokeWidth={1.35}/></span><small>{meta.label}</small></div>
            <div className="project-directory-content">
              <div className="project-directory-topline"><span className="project-directory-category">{meta.name}</span><span className="project-directory-status"><i/>{projectLifecycle[p.slug]?.labelAr??p.status}</span></div>
              <h3>{p.name}</h3><b className="project-directory-label">{p.label}</b><p>{p.summary}</p>
              <div className="project-directory-meta"><span>{p.repository?'مستودع برمجي متاح':'ملف مشروع'}</span><span>{p.stack.length} تقنية ومكوّنًا</span><span>{p.updatedAt?`آخر تحديث للمستودع: ${p.updatedAt}`:'تاريخ التحديث غير موثق'}</span><span>{p.featured?'مشروع مميز':'ضمن أرشيف الأعمال'}</span></div>
              <div className="project-directory-bottom"><div className="project-directory-tags">{p.stack.slice(0,5).map(x=><span key={x}>{x}</span>)}{p.stack.length>5&&<span>+{p.stack.length-5}</span>}</div><div className="project-directory-actions"><button type="button" onClick={()=>setSelectedProject(p)} aria-haspopup="dialog">التفاصيل <ArrowUpLeft size={15}/></button><Link href={'/'+locale+'/projects/'+p.slug}>الملف الكامل <ArrowUpLeft size={15}/></Link>{p.repository&&<a href={p.repository} target="_blank" rel="noreferrer">GitHub <ExternalLink size={13}/></a>}</div></div>
            </div>
          </article>;
        })}
      </div>
      {visible.length===0&&!featuredVisible&&<div className="portfolio-archive-empty">لا توجد مشاريع تطابق البحث أو عوامل التصفية الحالية. جرّب تعديل عبارة البحث أو إعادة ضبط التصفية.</div>}
      <p className="portfolio-archive-disclaimer">تختلف مستويات التوثيق والتطوير من مشروع لآخر. وتُعرض المشاريع التعاونية بوصفها أعمالًا مشتركة، مع توضيح المساهمة الفردية وفق المعلومات المتاحة.</p>
    </section>



    {selectedProject&&<div className="project-modal-backdrop" role="presentation" onMouseDown={event=>{if(event.target===event.currentTarget)setSelectedProject(null)}}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" tabIndex={-1} dir="rtl">
        <header className="project-modal-header">
          <div className="project-modal-brand"><span className="project-modal-brand-icon"><Layers3 size={21}/></span><span><small>ARFAT ALKAMLI / PROJECT PROFILE</small><b>ملف المشروع الهندسي</b></span></div>
          <button type="button" className="project-modal-close" onClick={()=>setSelectedProject(null)} aria-label="إغلاق النافذة"><X size={19}/></button>
        </header>
        <div className="project-modal-content">
          <div className="project-modal-hero">
            <div className="project-modal-symbol"><ShieldCheck size={37} strokeWidth={1.3}/><span>ENGINEERED<br/>PROJECT</span></div>
            <div className="project-modal-heading">
              <span className="project-modal-category">{categoryMeta[selectedProject.category].label}</span>
              <div className="project-modal-status"><i/>{selectedProject.status}</div>
              <h2 id="project-modal-title">{selectedProject.name}</h2>
              <h3>{selectedProject.label}</h3>
            </div>
          </div>
          <section className="project-modal-section">
            <div className="project-modal-section-title"><FileText size={16}/><h4>نبذة عن المشروع</h4><span>01 / OVERVIEW</span></div>
            <p className="project-modal-description">{selectedProject.summary}</p>
          </section>
          <div className="project-modal-detail-grid">
            <section className="project-modal-section project-modal-contribution">
              <div className="project-modal-section-title"><Terminal size={16}/><h4>المساهمة والدور الهندسي</h4><span>02 / ROLE</span></div>
              <p>{selectedProject.contribution}</p>
            </section>
            <section className="project-modal-section">
              <div className="project-modal-section-title"><Code2 size={16}/><h4>التقنيات والمكونات</h4><span>03 / STACK</span></div>
              <div className="project-modal-tech">{selectedProject.stack.map(item=><span key={item}>{item}</span>)}</div>
            </section>
          </div>
          <footer className="project-modal-footer">
            <span className="project-modal-reference"><GitBranch size={14}/> PROJECT REF / {selectedProject.slug.toUpperCase()}</span>
            <div className="project-modal-actions">
              {selectedProject.repository&&<a href={selectedProject.repository} target="_blank" rel="noreferrer"><FolderGit2 size={15}/> المستودع البرمجي <ExternalLink size={13}/></a>}
              <Link href={'/'+locale+'/projects/'+selectedProject.slug}>صفحة المشروع <ArrowRightIcon size={15}/></Link>
              <button type="button" className="project-modal-done" onClick={()=>setSelectedProject(null)}>إغلاق الملف</button>
            </div>
          </footer>
        </div>
      </section>
    </div>}
  </main>;
}
