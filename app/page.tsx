import Link from 'next/link';
import Image from 'next/image';
import { cookies } from 'next/headers';
import type { Metadata } from 'next';
import {
  ArrowUpLeft,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  Code2,
  Cpu,
  FileText,
  Fingerprint,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  Network,
  ShieldCheck,
  Terminal,
  Users,
} from 'lucide-react';
import { siteUrl } from '../lib/site';
import { localizedAlternates } from '../lib/seo';
import { projects as staticProjects, projectLifecycle } from '../data/projects';
import { allCredentials as staticCredentials } from '../data/credentials';
import { skillDomainsAr } from '../data/skills-directory';
import HomePageEnglish from './HomePageEnglish';
import {getCmsCollection,mergeCmsBySlug,toCmsProject,toCmsCredential} from '../lib/cms';

export const revalidate = 60;
import './home.css';

export async function generateMetadata(): Promise<Metadata> {
  const en = (await cookies()).get('portfolio-locale')?.value === 'en';
  const locale = en ? 'en' : 'ar';
  const title = en ? 'Arfat Alkamli | Cybersecurity & Software Portfolio' : 'الملف المهني | عرفات الكاملي';
  const description = en
    ? 'Arfat Alkamli — Cybersecurity and Networks student focused on defensive security, security research, software engineering, and practical technical projects.'
    : 'الملف المهني لعرفات الكاملي، طالب الأمن السيبراني والشبكات، المهتم بالأمن الدفاعي والبحث الأمني وهندسة البرمجيات والمشاريع التقنية.';
  const url = `${siteUrl}/${locale}`;
  return {
    title: { absolute: title },
    description,
    alternates: localizedAlternates('/', locale),
    openGraph: {
      type: 'website',
      title: en ? 'Arfat Alkamli | Cybersecurity & Software Portfolio' : 'الملف المهني | عرفات الكاملي',
      description,
      url,
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: en ? 'Arfat Alkamli | Cybersecurity & Software Portfolio' : 'الملف المهني | عرفات الكاملي',
      description,
      images: ['/opengraph-image'],
    },
  };
}

const disciplines = [
  {
    icon: Fingerprint,
    number: '01',
    href: '/ar/research',
    title: 'البحث الأمني وتحليل الشيفرات',
    text: 'مراجعة أمن التطبيقات، تحليل السلوك وتدفقات المصادقة، دراسة الثغرات، وكتابة ملاحظات فنية قابلة للتحقق.',
    tags: ['SAST', 'SSO Review', 'توثيق الثغرات'],
    cta: 'استكشف الأبحاث',
  },
  {
    icon: Network,
    number: '02',
    href: '/ar/labs',
    title: 'الأمن الدفاعي والشبكات',
    text: 'مفاهيم المراقبة الأمنية والاستجابة للحوادث، أمن الشبكات، والتحقيق الجنائي الرقمي ضمن بيئات اختبار معزولة.',
    tags: ['SOC & Splunk', 'Wireshark', 'DFIR'],
    cta: 'استكشف المعامل',
  },
  {
    icon: Terminal,
    number: '03',
    href: '/ar/projects',
    title: 'هندسة البرمجيات التطبيقية',
    text: 'تصميم وبناء تطبيقات الويب وسطح المكتب والهاتف مع التركيز على وضوح البنية وجودة التنفيذ والتخزين الآمن.',
    tags: ['Python', 'Flutter', 'TypeScript'],
    cta: 'استكشف المشاريع',
  },
];

const featuredSlugs = ['aegis-titan', 'cryptolab-pro', 'academic-os'] as const;

const projectPhotos: Record<string, { src: string; alt: string }> = {
  'cryptolab-pro': {
    src: '/projects/photos/cryptolab-pro.jpg',
    alt: 'صورة توضيحية لمشروع CryptoLab-Pro — منصة التشفير والتحليل',
  },
  'academic-os': {
    src: '/projects/photos/academic-os.jpg',
    alt: 'صورة توضيحية لمشروع Academic OS — منصة الإدارة الأكاديمية',
  },
};

export default async function HomePage() {
  const locale = (await cookies()).get('portfolio-locale')?.value === 'en' ? 'en' : 'ar';
  const [projectCollection, credentialCollection] = await Promise.all([
    getCmsCollection('project', locale),
    getCmsCollection('credential', locale)
  ]);
  const projects = mergeCmsBySlug(staticProjects, projectCollection, (record, previous) =>
    record.slug === 'aegis-titan' ? previous! : toCmsProject(record, previous, locale)
  );
  const allCredentials = mergeCmsBySlug(staticCredentials, credentialCollection, (record, previous) =>
    toCmsCredential(record, previous, locale)
  );
  const professionalCredentials = allCredentials.filter(item => item.kind === 'professional');
  if (locale === 'en') return <HomePageEnglish projects={projects} credentials={allCredentials} />;

  const featured = featuredSlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const highlightedCreds = professionalCredentials.slice(0, 4);
  const highlightedDomains = skillDomainsAr.slice(0, 5);

  return (
    <main id="main-content" className="home-v3" dir="rtl">
      {/* ==================== HERO ==================== */}
      <div className="hv-hero-wrap">
        <section className="hv-shell hv-hero" aria-labelledby="home-title">
          <div className="hv-hero-copy">
            <div className="hv-overline">
              <span className="hv-overline-bar" aria-hidden="true" />
              <span>PORTFOLIO · 2026</span>
            </div>
            <p className="hv-role">الأمن السيبراني والشبكات · هندسة البرمجيات</p>
            <h1 id="home-title" className="hv-hero-title">
              عرفات <span>الكاملي</span>
            </h1>
            <p className="hv-tagline" dir="ltr">
              Building Systems. <em>Securing the Future.</em>
            </p>
            <p className="hv-intro">
              طالب أمن سيبراني وشبكات ومطوّر مشاريع تقنية مستقل. أجمع بين البحث الأمني،
              وأساسيات الدفاع السيبراني، وبناء برمجيات عملية تحوّل الأفكار الهندسية إلى
              حلول واضحة وقابلة للتحقق.
            </p>

            <a
              className="hv-orcid-badge"
              href="https://orcid.org/0009-0008-1348-5146"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="hv-orcid-id" aria-hidden="true">iD</span>
              <span>المعرّف الأكاديمي ORCID</span>
              <strong>0009-0008-1348-5146</strong>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <div className="hv-actions">
              <Link href="/ar/projects" className="hv-btn hv-btn-primary">
                <span>استكشف المشاريع</span>
                <ArrowUpLeft size={17} aria-hidden="true" />
              </Link>
              <Link href="/ar/cv" className="hv-btn hv-btn-secondary">
                <FileText size={16} aria-hidden="true" />
                <span>السيرة الذاتية</span>
              </Link>
              <Link href="/ar/contact" className="hv-btn hv-btn-text">
                <span>تواصل معي</span>
                <ArrowUpLeft size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="hv-hero-meta">
              <span>
                <MapPin size={14} aria-hidden="true" />
                اليمن
              </span>
              <span>
                <BookOpen size={14} aria-hidden="true" />
                كلية المنار الجامعية · المستوى الثالث
              </span>
              <span>
                <Users size={14} aria-hidden="true" />
                مسؤول اللجنة العلمية
              </span>
            </div>
          </div>

          <aside className="hv-profile-card" aria-label="بطاقة الملف الشخصي لعرفات الكاملي">
            <div className="hv-profile-top">
              <span>AK / 01</span>
              <span className="hv-profile-status">ملف مهني موثّق</span>
            </div>
            <div className="hv-portrait-box">
              <Image
                src="/images/arfat-alkamali.jpg"
                alt="الصورة الشخصية لعرفات الكاملي"
                fill
                priority
                sizes="(max-width: 860px) 320px, 340px"
                className="hv-portrait-img"
              />
              <div className="hv-portrait-overlay">
                <div>
                  <strong>عرفات الكاملي</strong>
                  <small>أمن سيبراني وشبكات · تطوير برمجيات</small>
                </div>
                <span className="hv-portrait-shield" aria-hidden="true">
                  <ShieldCheck size={18} />
                </span>
              </div>
            </div>
            <div className="hv-profile-stats">
              <div className="hv-profile-stat">
                <strong>{projects.length.toString().padStart(2, '0')}</strong>
                <span>مشروع تقني</span>
              </div>
              <div className="hv-profile-stat">
                <strong>{allCredentials.length.toString().padStart(2, '0')}</strong>
                <span>شهادة واعتماد</span>
              </div>
              <div className="hv-profile-stat">
                <strong>{skillDomainsAr.length.toString().padStart(2, '0')}</strong>
                <span>مجالات مهارية</span>
              </div>
            </div>
          </aside>
        </section>
      </div>

      {/* ==================== PROOF STRIP ==================== */}
      <section className="hv-shell hv-proof-strip" aria-label="لمحة سريعة عن المسار المهني">
        <div className="hv-proof-grid">
          <Link href="/ar/about" className="hv-proof-card">
            <div className="hv-proof-card-top">
              <span>01 / ACADEMIC</span>
              <GraduationCap size={17} aria-hidden="true" />
            </div>
            <strong>بكالوريوس الأمن السيبراني والشبكات</strong>
            <small>كلية المنار الجامعية للعلوم والتكنولوجيا · المستوى الثالث</small>
          </Link>

          <Link href="/ar/about" className="hv-proof-card">
            <div className="hv-proof-card-top">
              <span>02 / LEADERSHIP</span>
              <Users size={17} aria-hidden="true" />
            </div>
            <strong>مسؤول اللجنة العلمية</strong>
            <small>الملتقى الطلابي لقسمي الأمن السيبراني وتقنية المعلومات</small>
          </Link>

          <Link href="/ar/credentials" className="hv-proof-card">
            <div className="hv-proof-card-top">
              <span>03 / CREDENTIALS</span>
              <BadgeCheck size={17} aria-hidden="true" />
            </div>
            <strong>{professionalCredentials.length.toString().padStart(2, '0')} شارات رقمية موثّقة</strong>
            <small>اعتمادات تعليمية من Cisco وSplunk وOpenEDG قابلة للتحقق عبر Credly</small>
          </Link>

          <Link href="/ar/projects" className="hv-proof-card">
            <div className="hv-proof-card-top">
              <span>04 / ARCHIVE</span>
              <Code2 size={17} aria-hidden="true" />
            </div>
            <strong>{projects.length.toString().padStart(2, '0')} مشاريع تقنية موثّقة</strong>
            <small>أعمال شخصية وأكاديمية وتعاونية بنطاقات وأدوار واضحة</small>
          </Link>
        </div>
      </section>

      {/* ==================== FOCUS AREAS / SERVICES ==================== */}
      <section className="hv-shell hv-section" aria-labelledby="disciplines-title">
        <div className="hv-section-head">
          <div>
            <span className="hv-section-kicker">01 / AREAS OF FOCUS</span>
            <h2 id="disciplines-title">
              ثلاثة مسارات، <em>رؤية هندسية واحدة.</em>
            </h2>
          </div>
          <div className="hv-section-aside">
            <p>
              تتكامل الخلفية الأكاديمية مع الممارسة العملية في البحث الأمني والدفاع السيبراني
              وهندسة البرمجيات لتقديم حلول رصينة وموثّقة.
            </p>
          </div>
        </div>

        <div className="hv-focus-grid">
          {disciplines.map((item) => (
            <Link href={item.href} className="hv-focus-card" key={item.number}>
              <div className="hv-focus-head">
                <span className="hv-focus-icon" aria-hidden="true">
                  <item.icon size={23} strokeWidth={1.7} />
                </span>
                <span className="hv-focus-num">{item.number}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className="hv-tag-list">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <span className="hv-focus-link">
                <span>{item.cta}</span>
                <ArrowUpLeft size={15} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ==================== SELECTED WORK ==================== */}
      <div className="hv-work-wrap">
        <section className="hv-shell hv-section" id="featured" aria-labelledby="work-title">
          <div className="hv-section-head">
            <div>
              <span className="hv-section-kicker">02 / SELECTED WORK</span>
              <h2 id="work-title">
                من الفكرة <em>إلى التنفيذ.</em>
              </h2>
            </div>
            <div className="hv-section-aside">
              <p>
                نماذج مختارة من أرشيف يضم {projects.length} مشاريع موثّقة بين الأمن السيبراني
                وهندسة البرمجيات والتطبيقات الأكاديمية.
              </p>
              <Link href="/ar/projects" className="hv-more-link">
                <span>عرض جميع المشاريع ({projects.length})</span>
                <ArrowUpLeft size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="hv-project-grid">
            {featured.map((project, index) => {
              const lifecycle = projectLifecycle[project.slug];
              const photo = projectPhotos[project.slug];
              const isCompleted = lifecycle?.stage === 'completed';

              return (
                <Link
                  href={`/ar/projects/${project.slug}`}
                  className="hv-project-card"
                  key={project.slug}
                >
                  <div className="hv-project-media">
                    {photo ? (
                      <>
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="(max-width: 680px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                        <div className="hv-project-media-shade" aria-hidden="true" />
                      </>
                    ) : (
                      <div className="hv-project-emblem">
                        <ShieldCheck size={44} strokeWidth={1.35} aria-hidden="true" />
                        <strong>AEGIS-TITAN</strong>
                        <small>INDEPENDENT ENGINEERING</small>
                      </div>
                    )}
                    <span className={`hv-stage-badge${isCompleted ? ' is-completed' : ''}`}>
                      {lifecycle?.labelAr ?? project.status}
                    </span>
                    <span className="hv-project-index">0{index + 1}</span>
                  </div>

                  <div className="hv-project-body">
                    <span className="hv-project-label">{project.label}</span>
                    <h3>{project.name}</h3>
                    <p>{project.summary}</p>

                    {project.stack.length > 0 && (
                      <div className="hv-project-stack">
                        {project.stack.slice(0, 3).map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                    )}

                    <div className="hv-project-foot">
                      <span>استكشف ملف المشروع</span>
                      <ArrowUpLeft size={16} aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      {/* ==================== SKILLS & CREDENTIALS SNAPSHOT ==================== */}
      <section className="hv-shell hv-section" aria-labelledby="capabilities-title">
        <div className="hv-section-head">
          <div>
            <span className="hv-section-kicker">03 / CAPABILITIES & PROOF</span>
            <h2 id="capabilities-title">
              المهارات <em>والاعتمادات الرقمية.</em>
            </h2>
          </div>
          <div className="hv-section-aside">
            <p>
              نظرة تنفيذية على مجالات الممارسة التقنية وأحدث الشارات التعليمية القابلة للتحقق
              مباشرة عبر الجهات المانحة.
            </p>
          </div>
        </div>

        <div className="hv-dual-grid">
          <div className="hv-panel">
            <div className="hv-panel-head">
              <div>
                <span className="hv-section-kicker">SKILLS DIRECTORY</span>
                <h3>مجالات المهارات الأساسية</h3>
                <p>موزعة على {skillDomainsAr.length} مجالات تقنية بين التطوير والدفاع والشبكات.</p>
              </div>
              <span className="hv-panel-icon" aria-hidden="true">
                <Cpu size={21} />
              </span>
            </div>

            <div className="hv-domain-list">
              {highlightedDomains.map((domain) => (
                <div className="hv-domain-row" key={domain.id}>
                  <div>
                    <strong>{domain.title}</strong>
                    <small>{domain.skills.slice(0, 3).map((s) => s.name).join(' · ')}</small>
                  </div>
                  <span className="hv-domain-count">{domain.skills.length}</span>
                </div>
              ))}
            </div>

            <div className="hv-panel-foot">
              <Link href="/ar/skills" className="hv-more-link">
                <span>تصفّح دليل المهارات الكامل</span>
                <ArrowUpLeft size={15} aria-hidden="true" />
              </Link>
              <Link href="/ar/cv" className="hv-more-link">
                <span>عرض السيرة الذاتية</span>
                <ArrowUpLeft size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="hv-panel">
            <div className="hv-panel-head">
              <div>
                <span className="hv-section-kicker">VERIFIED CREDENTIALS</span>
                <h3>أبرز الشهادات والشارات</h3>
                <p>موثّقة بروابط تحقق رسمية عبر Credly وسجل الورش المكتملة.</p>
              </div>
              <span className="hv-panel-icon" aria-hidden="true">
                <Award size={21} />
              </span>
            </div>

            <div className="hv-cred-list">
              {highlightedCreds.map((cred) => (
                <Link
                  href={`/ar/credentials/${cred.slug}`}
                  className="hv-cred-row"
                  key={cred.slug}
                >
                  <span className="hv-cred-mark" aria-hidden="true">
                    <BadgeCheck size={18} />
                  </span>
                  <div className="hv-cred-info">
                    <strong>{cred.titleAr}</strong>
                    <small>
                      <bdi>{cred.issuerAr}</bdi> · <bdi>{cred.dateAr}</bdi>
                    </small>
                  </div>
                  <ArrowUpLeft size={15} className="hv-cred-arrow" aria-hidden="true" />
                </Link>
              ))}
            </div>

            <div className="hv-panel-foot">
              <Link href="/ar/credentials" className="hv-more-link">
                <span>جميع الشهادات ({allCredentials.length})</span>
                <ArrowUpLeft size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CONNECT BANNER ==================== */}
      <section className="hv-shell hv-connect-section" aria-labelledby="connect-title">
        <div className="hv-connect-card">
          <div className="hv-connect-copy">
            <span className="hv-section-kicker">04 / CONNECT</span>
            <h2 id="connect-title">
              لنبنِ شيئاً <em>يستحق أن يُؤمَن.</em>
            </h2>
            <p>
              متاح للتواصل المهني، ومناقشة المشاريع التقنية، والأبحاث الأمنية، وفرص التعاون
              الأكاديمي والهندسي.
            </p>
            <div className="hv-connect-actions">
              <Link href="/ar/contact" className="hv-btn hv-btn-light">
                <span>ابدأ التواصل</span>
                <ArrowUpLeft size={17} aria-hidden="true" />
              </Link>
              <Link href="/ar/cv" className="hv-btn hv-btn-outline-light">
                <FileText size={16} aria-hidden="true" />
                <span>السيرة الذاتية</span>
              </Link>
            </div>
          </div>

          <div className="hv-social-grid">
            <a
              href="https://orcid.org/0009-0008-1348-5146"
              target="_blank"
              rel="noopener noreferrer"
              className="hv-social-tile"
            >
              <div className="hv-social-tile-top">
                <span className="hv-orcid-id" aria-hidden="true">iD</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
              <div>
                <strong>ORCID</strong>
                <small>0009-0008-1348-5146</small>
              </div>
            </a>

            <a
              href="https://github.com/arfat-alkamly"
              target="_blank"
              rel="noopener noreferrer"
              className="hv-social-tile"
            >
              <div className="hv-social-tile-top">
                <Github size={19} aria-hidden="true" />
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
              <div>
                <strong>GitHub</strong>
                <small>@arfat-alkamly</small>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/arfat-alkamly-399676409"
              target="_blank"
              rel="noopener noreferrer"
              className="hv-social-tile"
            >
              <div className="hv-social-tile-top">
                <Linkedin size={19} aria-hidden="true" />
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
              <div>
                <strong>LinkedIn</strong>
                <small>Arfat Alkamli</small>
              </div>
            </a>

            <a
              href="https://www.credly.com/users/arfat-alkamly"
              target="_blank"
              rel="noopener noreferrer"
              className="hv-social-tile"
            >
              <div className="hv-social-tile-top">
                <GraduationCap size={19} aria-hidden="true" />
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
              <div>
                <strong>Credly</strong>
                <small>{professionalCredentials.length} badges</small>
              </div>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
