import type {Metadata} from 'next';
import {cookies} from 'next/headers';
import {projects,type Project} from '../../data/projects';
import {projectTranslations} from '../../data/project-translations';
import {allCredentials} from '../../data/credentials';
import {skillDomains} from '../../data/skills-catalog';
import {profileCatalog} from '../../data/profile-catalog';
import CVPrintToolbar from './CVPrintToolbar';
import styles from './cv.module.css';
import {localizedAlternates} from '../../lib/seo';

const siteUrl='https://arfat-phi.vercel.app';
const orcid=profileCatalog.identity.orcid;
const credentials=allCredentials.filter(credential=>credential.kind==='professional'&&credential.verifyUrl);

const selectedSlugs=['aegis-titan','cryptolab-pro','academic-os','crypto-master-enterprise'];
const copy={
 ar:{
  title:'السيرة الذاتية الهندسية',
  summary:'طالب أمن سيبراني وشبكات ومطوّر مشاريع تقنية مستقل، أعمل على بناء تطبيقات وأدوات عملية، وأطوّر مهاراتي في الأمن الدفاعي وتحليل الشيفرات والشبكات. يجمع مساري بين الدراسة الأكاديمية والتطبيق عبر مشاريع شخصية وتجارب موثقة، مع التركيز على فهم الأنظمة والتحقق من النتائج والعمل ضمن نطاقات مصرح بها.',
  competencies:'المهارات التقنية ومجالات الممارسة',
  systems:'المشاريع التقنية المختارة',
  certifications:'الشهادات والشارات الرقمية المختارة',
  education:'المؤهل الأكاديمي',
  academicFocus:'المحاور الأكاديمية الحالية',
  verify:'التحقق من الشهادة',
  roleLabel:'الدور',
  stackLabel:'النطاق والتقنيات',
  statusLabel:'الحالة',
  back:'العودة إلى النبذة',
  print:'حفظ / طباعة بصيغة PDF',
  pageTitle:'السيرة الذاتية | عرفات الكاملي',
  pageDescription:'السيرة الذاتية لعرفات الكاملي، طالب الأمن السيبراني والشبكات ومطوّر المشاريع التقنية.'
 },
 en:{
  title:'ENGINEERING CURRICULUM VITAE',
  summary:'Cybersecurity and Networks student and independent technology project developer. I build practical applications and tools while developing my capabilities in defensive security, source-code analysis, and networking. My work combines academic study with hands-on personal projects and documented experiments, emphasizing systems understanding, verifiable results, and authorized scope.',
  competencies:'TECHNICAL SKILLS & AREAS OF PRACTICE',
  systems:'SELECTED TECHNICAL PROJECTS',
  certifications:'SELECTED DIGITAL CREDENTIALS',
  education:'EDUCATION',
  academicFocus:'CURRENT ACADEMIC FOCUS',
  verify:'Verify credential',
  roleLabel:'ROLE',
  stackLabel:'TECHNICAL SCOPE / STACK',
  statusLabel:'STATUS',
  back:'Back to About',
  print:'Save / Print as PDF',
  pageTitle:'CV | Arfat Alkamli',
  pageDescription:'Professional CV for Arfat Alkamli, a Cybersecurity and Networks student and independent technology project developer.'
 }
} as const;

export async function generateMetadata():Promise<Metadata>{
 const locale=(await cookies()).get('portfolio-locale')?.value==='en'?'en':'ar';
 const t=copy[locale];
 return {title:t.pageTitle,description:t.pageDescription,alternates:localizedAlternates('/cv',locale),robots:{index:true,follow:true}};
}

export default async function CVPage(){
 const locale=(await cookies()).get('portfolio-locale')?.value==='en'?'en':'ar';
 const t=copy[locale];
 const isArabic=locale==='ar';
 const selected=selectedSlugs.map(slug=>projects.find(project=>project.slug===slug)).filter((project):project is Project=>Boolean(project));
 return <main className={`${styles.cvPage} cv-print-route`} dir={isArabic?'rtl':'ltr'} lang={locale}>
  <CVPrintToolbar locale={locale} backLabel={t.back} printLabel={t.print}/>
  <article className={styles.document}>
   <header className={styles.header}>
    <div className={styles.nameBlock}>
     <p className={styles.eyebrow}>{isArabic?'ملف مهني هندسي':'PROFESSIONAL ENGINEERING PROFILE'}</p>
     <h1>{isArabic?'عرفات الكاملي':'Arfat Alkamli'}</h1>
     <h2>{isArabic?profileCatalog.identity.roleAr:profileCatalog.identity.roleEn}</h2>
    </div>
    <div className={styles.contact} aria-label={isArabic?'قنوات التواصل المهنية':'Professional contact channels'}>
     <a href="mailto:alkamlyrfat@gmail.com">alkamlyrfat@gmail.com</a>
     <a href="https://www.linkedin.com/in/arfat-alkamly-399676409" target="_blank" rel="noreferrer">LinkedIn / arfat-alkamly</a>
     <a href="https://github.com/arfat-alkamly" target="_blank" rel="noreferrer">GitHub / arfat-alkamly</a>
     <a href={`https://orcid.org/${orcid}`} target="_blank" rel="noreferrer">ORCID / {orcid}</a>
     <a href={siteUrl} target="_blank" rel="noreferrer">arfat-phi.vercel.app</a>
     <span>{isArabic?profileCatalog.identity.locationAr:profileCatalog.identity.locationEn}</span>
    </div>
   </header>

   <section className={styles.section}>
    <h2>{isArabic?'الملخص التنفيذي':'EXECUTIVE SUMMARY'}</h2>
    <p className={styles.summary}>{t.summary}</p>
   </section>

   <section className={styles.section}>
    <h2>{t.competencies}</h2>
    <div className={styles.skillGroups}>
     {skillDomains.map(domain=><div className={styles.skillGroup} key={domain.id}>
      <h3>{isArabic?domain.titleAr:domain.titleEn}</h3>
      <p>{domain.skills.map(skill=>isArabic?skill.nameAr:skill.nameEn).join(' · ')}</p>
     </div>)}
    </div>
   </section>

   <section className={styles.section}>
    <h2>{t.systems}</h2>
    <div className={styles.projects}>
     {selected.map(project=><article className={styles.project} key={project.slug}>
      <div className={styles.projectHeading}>
       <h3><a href={`${siteUrl}/${locale}/projects/${project.slug}`}>{project.name}</a></h3>
       <span>{isArabic?project.status:(projectTranslations[project.slug]?.status??project.status)}</span>
      </div>
      <div className={styles.projectLinks}>
       <a href={`${siteUrl}/${locale}/projects/${project.slug}`}>{isArabic?'عرض ملف المشروع':'View project'}</a>
       {project.repository&&<a href={project.repository} target="_blank" rel="noreferrer">{isArabic?'مستودع GitHub':'GitHub repository'}</a>}
      </div>
      <p>{isArabic?project.contribution:(projectTranslations[project.slug]?.contribution??project.contribution)}</p>
      <p className={styles.stack}><b>{t.stackLabel}:</b> {project.stack.join(' · ')}</p>
     </article>)}
    </div>
   </section>

   <section className={styles.section}>
    <h2>{t.certifications}</h2>
    <ul className={styles.certifications}>
     {credentials.map(credential=><li key={credential.slug}>
      <span><strong>{isArabic?credential.titleAr:credential.titleEn}</strong><small>{isArabic?credential.issuerAr:credential.issuerEn}</small></span>
      <a href={credential.verifyUrl!} target="_blank" rel="noreferrer">{t.verify}</a>
     </li>)}
    </ul>
   </section>

   <section className={styles.section}>
    <h2>{t.education}</h2>
    <div className={styles.education}>
     <p>{isArabic?`${profileCatalog.education.degreeAr} ${profileCatalog.education.programAr} — ${profileCatalog.education.institutionAr} (الخطة الأكاديمية: ${profileCatalog.education.startYear}–${profileCatalog.education.endYear}؛ المستوى ${profileCatalog.education.currentLevel}).`:`${profileCatalog.education.degreeEn} in ${profileCatalog.education.programEn} — ${profileCatalog.education.institutionEn} (academic plan: ${profileCatalog.education.startYear}–${profileCatalog.education.endYear}; Level ${profileCatalog.education.currentLevel}).`}</p>
     <p>{isArabic?`${profileCatalog.experience.roleAr} — ${profileCatalog.experience.organizationAr}، ${profileCatalog.experience.groupAr}.`:`${profileCatalog.experience.roleEn} — ${profileCatalog.experience.organizationEn}, ${profileCatalog.experience.groupEn}.`}</p>
     <p><a href="https://t.me/USF_CS_manar_CYS_3" target="_blank" rel="noreferrer">{isArabic?'القناة العلمية الرسمية':'Scientific committee channel'}</a></p>
    </div>
    <div className={styles.academicFocus}>
     <h3>{t.academicFocus}</h3>
     <ul>{(isArabic?profileCatalog.education.currentAr:profileCatalog.education.currentEn).split(/[،,]\\s*/).filter(Boolean).map(item=><li key={item}>{item}</li>)}</ul>
    </div>
   </section>
   <footer className={styles.documentFooter}>
    <span>ARFAT ALKAMLI</span>
    <span>BUILDING SYSTEMS. SECURING THE FUTURE.</span>
   </footer>
  </article>
 </main>;
}
