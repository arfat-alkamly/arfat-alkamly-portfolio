import type {Metadata} from 'next';
import {siteUrl} from '../../lib/site';
import {cookies} from 'next/headers';
import {projects,type Project} from '../../data/projects';
import {professionalCredentials} from '../../data/credentials';
import CVPrintToolbar from './CVPrintToolbar';
import styles from './cv.module.css';
import {localizedAlternates,localizedOpenGraph} from '../../lib/seo';


const orcid='0009-0008-1348-5146';
const credentials = professionalCredentials
 .filter(credential => Boolean(credential.badgeId))
 .map(credential => ({
  name: credential.titleEn,
  issuer: credential.issuerEn.replace('Cisco with Splunk','Cisco · Splunk').replace('Cisco with OpenEDG','Cisco · OpenEDG'),
  id: credential.badgeId!
 }));

const selectedSlugs=['aegis-titan','cryptolab-pro','academic-os','crypto-master-enterprise'];
const skillGroups=[
 {key:'security',ar:'الأمن السيبراني والعمليات الدفاعية',en:'Cybersecurity & Defensive Operations',items:['Network Security','Threat Detection','Digital Forensics Fundamentals','Incident Response','Malware Analysis (Developing)','Cryptography','Vulnerability Analysis','Open-source Code Review','Application Security Review']},
 {key:'software',ar:'هندسة البرمجيات والتطوير',en:'Software Engineering & Development',items:['Python','C#','Dart','Flutter','JavaScript','HTML5','CSS3','Java','Tauri','Git & GitHub','SQL','PL/SQL','SQLite']},
 {key:'systems',ar:'الأنظمة والأدوات الأمنية',en:'Systems & Security Tooling',items:['Kali Linux','Linux','Windows','VMware','Wireshark','Cisco Networking','VS Code','Oracle Database','Virtualization','Cloud Computing Fundamentals']}
];
const copy={
 ar:{
  title:'السيرة الذاتية الهندسية',
  role:'طالب أمن سيبراني وشبكات | مطوّر برمجيات',
  location:'اليمن',
  summary:'طالب أمن سيبراني وشبكات ومطوّر مشاريع تقنية مستقل، أعمل على بناء تطبيقات وأدوات عملية، وأطوّر مهاراتي في الأمن الدفاعي وتحليل الشيفرات والشبكات. يجمع مساري بين الدراسة الأكاديمية والتطبيق عبر مشاريع شخصية وتجارب موثقة، مع التركيز على فهم الأنظمة والتحقق من النتائج والعمل ضمن نطاقات مصرح بها.',
  competencies:'المهارات التقنية ومجالات الممارسة',
  systems:'المشاريع التقنية المختارة',
  certifications:'الشهادات والشارات الرقمية المختارة',
  education:'المؤهل الأكاديمي',
  academicFocus:'المحاور الأكاديمية الحالية',
  coursework:['تطوير الويب','التشفير','أمن المعلومات والشبكات','مناهج البحث العلمي','أساسيات تطوير البرمجيات','الذكاء الاصطناعي للأمن السيبراني','مهارات الاتصال'],
  verify:'التحقق من الشهادة',
  roleLabel:'الدور',
  stackLabel:'النطاق والتقنيات',
  statusLabel:'الحالة',
  projectRole:{
   'aegis-titan':'قيادة وتطوير فردي لمشروع هندسي مستقل طويل الأمد، مع التركيز على وضوح الرؤية، والانضباط في التطوير، والتحسين المستمر.',
   'cryptolab-pro':'تصميم وتطوير فردي لمنصة تشفير وتحليل تجمع الخوارزميات الكلاسيكية وAES-256-GCM وتشفير الملفات الثنائية والتحقق من السلامة والتوثيق.',
   'academic-os':'تصميم وتطوير تطبيق أكاديمي متعدد المنصات ببنية Clean Architecture وتخزين محلي وإدارة مهام ومقررات وجداول واختبارات؛ قيد التطوير.',
   'crypto-master-enterprise':'تطوير تطبيق سطح مكتب للتشفير وتحليل الشفرات، مع أدوات الإنتروبيا وAvalanche وقياس الأداء وتصدير التقارير؛ قيد التطوير.'
  },
  educationLine:'بكالوريوس الأمن السيبراني والشبكات — كلية المنار الجامعية للعلوم والتكنولوجيا (الخطة الأكاديمية: 2024–2028؛ المستوى الثالث).',
  leadership:'مسؤول اللجنة العلمية — الملتقى الطلابي لقسمي الأمن السيبراني وتقنية المعلومات، المستوى الثالث.',
  back:'العودة إلى النبذة',
  print:'حفظ / طباعة بصيغة PDF',
  pageTitle:'السيرة الذاتية',
  pageDescription:'السيرة الذاتية لعرفات الكاملي، طالب الأمن السيبراني والشبكات ومطوّر المشاريع التقنية.'
 },
 en:{
  title:'ENGINEERING CURRICULUM VITAE',
  role:'Cybersecurity & Networks Student | Software Developer',
  location:'Yemen',
  summary:'Cybersecurity and Networks student and independent technology project developer. I build practical applications and tools while developing my capabilities in defensive security, source-code analysis, and networking. My work combines academic study with hands-on personal projects and documented experiments, emphasizing systems understanding, verifiable results, and authorized scope.',
  competencies:'TECHNICAL SKILLS & AREAS OF PRACTICE',
  systems:'SELECTED TECHNICAL PROJECTS',
  certifications:'SELECTED DIGITAL CREDENTIALS',
  education:'EDUCATION',
  academicFocus:'CURRENT ACADEMIC FOCUS',
  coursework:['Web Development','Cryptography','Information Security & Networks','Research Methods','Software Development Fundamentals','AI for Cybersecurity','Communication Skills'],
  verify:'Verify credential',
  roleLabel:'ROLE',
  stackLabel:'TECHNICAL SCOPE / STACK',
  statusLabel:'STATUS',
  projectRole:{
   'aegis-titan':'Individually led and continuously developed as a long-term independent engineering project, with an emphasis on clear direction, disciplined development, and continuous improvement.',
   'cryptolab-pro':'Individually designed and developed a cryptography and analysis platform combining classical ciphers, AES-256-GCM, binary-file encryption, integrity checks, and authentication.',
   'academic-os':'Designed and developed a cross-platform academic application using Clean Architecture and local storage for tasks, courses, schedules, and exams; in development.',
   'crypto-master-enterprise':'Developed a desktop application for cryptography and cipher analysis, including entropy, Avalanche, benchmarking, and report-export tools; in development.'
  },
  educationLine:'Bachelor’s in Cybersecurity and Networks — Al-Manar College for Science & Technology (academic plan: 2024–2028; Level 3).',
  leadership:'Scientific Committee Coordinator — Student Forum for Cybersecurity and Information Technology, Level 3.',
  back:'Back to About',
  print:'Save / Print as PDF',
  pageTitle:'CV',
  pageDescription:'Professional CV for Arfat Alkamli, a Cybersecurity and Networks student and independent technology project developer.'
 }
} as const;

export async function generateMetadata():Promise<Metadata>{
 const locale=(await cookies()).get('portfolio-locale')?.value==='en'?'en':'ar';
 const t=copy[locale];
 const title=t.pageTitle;
 const ogTitle=locale==='en'?'CV | Arfat Alkamli':'السيرة الذاتية | عرفات الكاملي';
 const description=t.pageDescription;
 const url=siteUrl+'/'+locale+'/cv';
 return {title,description,alternates:localizedAlternates('/cv',locale),openGraph:{...localizedOpenGraph(locale==='en'),type:'profile',title:ogTitle,description,url,images:[{url:'/opengraph-image',width:1200,height:630,alt:ogTitle}]},twitter:{card:'summary_large_image',title:ogTitle,description,images:['/opengraph-image']},robots:{index:true,follow:true}};
}

export default async function CVPage(){
 const locale=(await cookies()).get('portfolio-locale')?.value==='en'?'en':'ar';
 const t=copy[locale];
 const isArabic=locale==='ar';
 const selected=selectedSlugs.map(slug=>projects.find(project=>project.slug===slug)).filter((project):project is Project=>Boolean(project));
 return <main id="main-content" className={`${styles.cvPage} cv-print-route`} dir={isArabic?'rtl':'ltr'} lang={locale}>
  <CVPrintToolbar locale={locale} backLabel={t.back} printLabel={t.print}/>
  <article className={styles.document}>
   <header className={styles.header}>
    <div className={styles.nameBlock}>
     <p className={styles.eyebrow}>{isArabic?'ملف مهني هندسي':'PROFESSIONAL ENGINEERING PROFILE'}</p>
     <h1>{isArabic?'عرفات الكاملي':'Arfat Alkamli'}</h1>
     <h2>{t.role}</h2>
    </div>
    <div className={styles.contact} role="group" aria-label={isArabic?'قنوات التواصل المهنية':'Professional contact channels'}>
     <a href="mailto:alkamlyrfat@gmail.com">alkamlyrfat@gmail.com</a>
     <a href="https://www.linkedin.com/in/arfat-alkamly-399676409" target="_blank" rel="noopener noreferrer">LinkedIn / arfat-alkamly</a>
     <a href="https://github.com/arfat-alkamly" target="_blank" rel="noopener noreferrer">GitHub / arfat-alkamly</a>
     <a href={`https://orcid.org/${orcid}`} target="_blank" rel="noopener noreferrer">ORCID / {orcid}</a>
     <a href={siteUrl} target="_blank" rel="noopener noreferrer">arfat-phi.vercel.app</a>
     <span>{t.location}</span>
    </div>
   </header>

   <section className={styles.section}>
    <h2>{isArabic?'الملخص التنفيذي':'EXECUTIVE SUMMARY'}</h2>
    <p className={styles.summary}>{t.summary}</p>
   </section>

   <section className={styles.section}>
    <h2>{t.competencies}</h2>
    <div className={styles.skillGroups}>
     {skillGroups.map(group=><div className={styles.skillGroup} key={group.key}>
      <h3>{isArabic?group.ar:group.en}</h3>
      <p>{group.items.join(' · ')}</p>
     </div>)}
    </div>
   </section>

   <section className={styles.section}>
    <h2>{t.systems}</h2>
    <div className={styles.projects}>
     {selected.map(project=><article className={styles.project} key={project.slug}>
      <div className={styles.projectHeading}>
       <h3><a href={`${siteUrl}/${locale}/projects/${project.slug}`}>{project.name}</a></h3>
       <span>{project.status}</span>
      </div>
      <div className={styles.projectLinks}>
       <a href={`${siteUrl}/${locale}/projects/${project.slug}`}>{isArabic?'عرض ملف المشروع':'View project'}</a>
       {project.repository&&<a href={project.repository} target="_blank" rel="noopener noreferrer">{isArabic?'مستودع GitHub':'GitHub repository'}</a>}
      </div>
      <p>{t.projectRole[project.slug as keyof typeof t.projectRole]}</p>
      <p className={styles.stack}><b>{t.stackLabel}:</b> {project.stack.join(' · ')}</p>
     </article>)}
    </div>
   </section>

   <section className={styles.section}>
    <h2>{t.certifications}</h2>
    <ul className={styles.certifications}>
     {credentials.map(credential=><li key={credential.id}>
      <span><strong>{credential.name}</strong><small>{credential.issuer}</small></span>
      <a href={`https://www.credly.com/badges/${credential.id}/public_url`} target="_blank" rel="noopener noreferrer">{t.verify}</a>
     </li>)}
    </ul>
   </section>

   <section className={styles.section}>
    <h2>{t.education}</h2>
    <div className={styles.education}>
     <p>{t.educationLine}</p>
     <p>{t.leadership}</p>
     <p><a href="https://t.me/USF_CS_manar_CYS_3" target="_blank" rel="noopener noreferrer">{isArabic?'القناة العلمية الرسمية':'Scientific committee channel'}</a></p>
    </div>
    <div className={styles.academicFocus}>
     <h3>{t.academicFocus}</h3>
     <ul>{t.coursework.map(item=><li key={item}>{item}</li>)}</ul>
    </div>
   </section>
   <footer className={styles.documentFooter}>
    <span dir="ltr">ARFAT ALKAMLI</span>
    <span dir="ltr">BUILDING SYSTEMS. SECURING THE FUTURE.</span>
   </footer>
  </article>
 </main>;
}
