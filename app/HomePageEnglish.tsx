import Link from 'next/link';
import Image from 'next/image';
import {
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
import type { Project } from '../data/projects';
import type { CredentialRecord } from '../data/credentials';
import { skillDomainsEn } from '../data/skills-directory';

const projectCopy: Record<string, { label: string; summary: string }> = {
  'aegis-titan': {
    label: 'Independent Engineering Project',
    summary:
      'A long-term independent engineering initiative shaped by disciplined architecture and iterative development, presented through its direction and professional value.',
  },
  'cryptolab-pro': {
    label: 'Cryptography & Analysis Platform',
    summary:
      'A responsive cryptography learning lab featuring classical ciphers, AES-256-GCM text and binary-file encryption, SHA-256 hashing, and HMAC-SHA-256 verification.',
  },
  'academic-os': {
    label: 'Cross-Platform Academic Assistant',
    summary:
      'A personal student-focused application designed with Clean Architecture, offline-first local storage, task planning, courses, schedules, and secure auth.',
  },
};

const projectPhotos: Record<string, { src: string; alt: string }> = {
  'cryptolab-pro': {
    src: '/projects/photos/cryptolab-pro.jpg',
    alt: 'Editorial workspace photo representing CryptoLab-Pro',
  },
  'academic-os': {
    src: '/projects/photos/academic-os.jpg',
    alt: 'Editorial study planning photo representing Academic OS',
  },
};

const disciplines = [
  {
    icon: Fingerprint,
    number: '01',
    href: '/en/research',
    title: 'Security Research & Code Review',
    text: 'Reviewing application security, analyzing authentication flows, studying vulnerabilities, and documenting verifiable technical findings.',
    tags: ['SAST', 'SSO Review', 'CWE Reporting'],
    cta: 'Explore Research',
  },
  {
    icon: Network,
    number: '02',
    href: '/en/labs',
    title: 'Defensive Security & Networks',
    text: 'Monitoring and alert analysis concepts, incident response workflows, network security, and digital forensics inside isolated lab environments.',
    tags: ['SOC & Splunk', 'Wireshark', 'DFIR'],
    cta: 'Explore Labs',
  },
  {
    icon: Terminal,
    number: '03',
    href: '/en/projects',
    title: 'Applied Software Engineering',
    text: 'Designing and building web, desktop, and mobile tools with clean architecture, maintainable code, and practical local-first storage.',
    tags: ['Python', 'Flutter', 'TypeScript'],
    cta: 'Explore Projects',
  },
];

const featuredSlugs = ['aegis-titan', 'cryptolab-pro', 'academic-os'] as const;

export default function HomePageEnglish({projects,credentials}:{projects:Project[];credentials:CredentialRecord[]}) {
  const allCredentials = credentials;
  const professionalCredentials = credentials.filter(item => item.kind === 'professional');
  const featured = featuredSlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const highlightedCreds = professionalCredentials.slice(0, 4);
  const highlightedDomains = skillDomainsEn.slice(0, 5);

  return (
    <main id="main-content" className="home-v3" dir="ltr">
      {/* ==================== HERO ==================== */}
      <div className="hv-hero-wrap">
        <section className="hv-shell hv-hero" aria-labelledby="home-title">
          <div className="hv-hero-copy">
            <div className="hv-overline">
              <span className="hv-overline-bar" aria-hidden="true" />
              <span>PORTFOLIO · 2026</span>
            </div>
            <p className="hv-role">Cybersecurity & Networks · Software Engineering</p>
            <h1 id="home-title" className="hv-hero-title">
              Arfat <span>Alkamli</span>
            </h1>
            <p className="hv-tagline">
              Building Systems. <em>Securing the Future.</em>
            </p>
            <p className="hv-intro">
              Cybersecurity and Networks student and independent technology project developer. I
              combine security research, defensive engineering fundamentals, and practical software
              development to turn sound ideas into documented systems.
            </p>

            <a
              className="hv-orcid-badge"
              href="https://orcid.org/0009-0008-1348-5146"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="hv-orcid-id" aria-hidden="true">iD</span>
              <span>ORCID Researcher ID</span>
              <strong>0009-0008-1348-5146</strong>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <div className="hv-actions">
              <Link href="/en/projects" className="hv-btn hv-btn-primary">
                <span>Explore Projects</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/en/cv" className="hv-btn hv-btn-secondary">
                <FileText size={16} aria-hidden="true" />
                <span>View CV</span>
              </Link>
              <Link href="/en/contact" className="hv-btn hv-btn-text">
                <span>Get in Touch</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="hv-hero-meta">
              <span>
                <MapPin size={14} aria-hidden="true" />
                Yemen
              </span>
              <span>
                <BookOpen size={14} aria-hidden="true" />
                Al-Manar College · Level 3
              </span>
              <span>
                <Users size={14} aria-hidden="true" />
                Scientific Committee Coordinator
              </span>
            </div>
          </div>

          <aside className="hv-profile-card" aria-label="Profile card for Arfat Alkamli">
            <div className="hv-profile-top">
              <span>AK / 01</span>
              <span className="hv-profile-status">Verified Profile</span>
            </div>
            <div className="hv-portrait-box">
              <Image
                src="/images/arfat-alkamali.jpg"
                alt="Portrait of Arfat Alkamli"
                fill
                priority
                sizes="(max-width: 860px) 320px, 340px"
                className="hv-portrait-img"
              />
              <div className="hv-portrait-overlay">
                <div>
                  <strong>Arfat Alkamli</strong>
                  <small>Cybersecurity & Software</small>
                </div>
                <span className="hv-portrait-shield" aria-hidden="true">
                  <ShieldCheck size={18} />
                </span>
              </div>
            </div>
            <div className="hv-profile-stats">
              <div className="hv-profile-stat">
                <strong>{projects.length.toString().padStart(2, '0')}</strong>
                <span>Projects</span>
              </div>
              <div className="hv-profile-stat">
                <strong>{allCredentials.length.toString().padStart(2, '0')}</strong>
                <span>Credentials</span>
              </div>
              <div className="hv-profile-stat">
                <strong>{skillDomainsEn.length.toString().padStart(2, '0')}</strong>
                <span>Skill Areas</span>
              </div>
            </div>
          </aside>
        </section>
      </div>

      {/* ==================== PROOF STRIP ==================== */}
      <section className="hv-shell hv-proof-strip" aria-label="Professional snapshot">
        <div className="hv-proof-grid">
          <Link href="/en/about" className="hv-proof-card">
            <div className="hv-proof-card-top">
              <span>01 / ACADEMIC</span>
              <GraduationCap size={17} aria-hidden="true" />
            </div>
            <strong>B.Sc. Cybersecurity & Networks</strong>
            <small>Al-Manar College for Science & Technology · Level 3</small>
          </Link>

          <Link href="/en/about" className="hv-proof-card">
            <div className="hv-proof-card-top">
              <span>02 / LEADERSHIP</span>
              <Users size={17} aria-hidden="true" />
            </div>
            <strong>Scientific Committee Coordinator</strong>
            <small>Student Forum · Cybersecurity & IT Departments</small>
          </Link>

          <Link href="/en/credentials" className="hv-proof-card">
            <div className="hv-proof-card-top">
              <span>03 / CREDENTIALS</span>
              <BadgeCheck size={17} aria-hidden="true" />
            </div>
            <strong>{professionalCredentials.length.toString().padStart(2, '0')} Digital Badges</strong>
            <small>Cisco, Splunk & OpenEDG credentials verifiable on Credly</small>
          </Link>

          <Link href="/en/projects" className="hv-proof-card">
            <div className="hv-proof-card-top">
              <span>04 / ARCHIVE</span>
              <Code2 size={17} aria-hidden="true" />
            </div>
            <strong>{projects.length.toString().padStart(2, '0')} Technical Projects</strong>
            <small>Personal, academic, and collaborative work with clear scope</small>
          </Link>
        </div>
      </section>

      {/* ==================== FOCUS AREAS ==================== */}
      <section className="hv-shell hv-section" aria-labelledby="disciplines-title">
        <div className="hv-section-head">
          <div>
            <span className="hv-section-kicker">01 / AREAS OF FOCUS</span>
            <h2 id="disciplines-title">
              Three disciplines, <em>one engineering mindset.</em>
            </h2>
          </div>
          <div className="hv-section-aside">
            <p>
              Combining academic foundations with hands-on security research, defensive systems
              practice, and disciplined software development.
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
                <ArrowUpRight size={15} aria-hidden="true" />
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
                From concept <em>to implementation.</em>
              </h2>
            </div>
            <div className="hv-section-aside">
              <p>
                Highlights from an archive of {projects.length} documented projects spanning
                cybersecurity, software engineering, and academic tooling.
              </p>
              <Link href="/en/projects" className="hv-more-link">
                <span>Browse all projects ({projects.length})</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="hv-project-grid">
            {featured.map((project, index) => {
              const lifecycle = projectLifecycle[project.slug];
              const photo = projectPhotos[project.slug];
              const localized = projectCopy[project.slug];
              const isCompleted = lifecycle?.stage === 'completed';

              return (
                <Link
                  href={`/en/projects/${project.slug}`}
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
                      {lifecycle?.labelEn ?? 'In progress'}
                    </span>
                    <span className="hv-project-index">0{index + 1}</span>
                  </div>

                  <div className="hv-project-body">
                    <span className="hv-project-label">{localized?.label ?? 'Technical Project'}</span>
                    <h3>{project.name}</h3>
                    <p>{localized?.summary ?? project.summary}</p>

                    {project.stack.length > 0 && (
                      <div className="hv-project-stack">
                        {project.stack.slice(0, 3).map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                    )}

                    <div className="hv-project-foot">
                      <span>Explore case study</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      {/* ==================== CAPABILITIES & CREDENTIALS ==================== */}
      <section className="hv-shell hv-section" aria-labelledby="capabilities-title">
        <div className="hv-section-head">
          <div>
            <span className="hv-section-kicker">03 / CAPABILITIES & PROOF</span>
            <h2 id="capabilities-title">
              Skills & <em>verified credentials.</em>
            </h2>
          </div>
          <div className="hv-section-aside">
            <p>
              An executive view of active technical domains alongside digital badges verifiable
              directly through Credly and issuing bodies.
            </p>
          </div>
        </div>

        <div className="hv-dual-grid">
          <div className="hv-panel">
            <div className="hv-panel-head">
              <div>
                <span className="hv-section-kicker">SKILLS DIRECTORY</span>
                <h3>Core Technical Domains</h3>
                <p>Organized across {skillDomainsEn.length} domains spanning code, defense, and networks.</p>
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
              <Link href="/en/skills" className="hv-more-link">
                <span>Browse full skills directory</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/en/cv" className="hv-more-link">
                <span>View CV</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="hv-panel">
            <div className="hv-panel-head">
              <div>
                <span className="hv-section-kicker">VERIFIED CREDENTIALS</span>
                <h3>Featured Digital Badges</h3>
                <p>Documented with official Credly verification links and workshop records.</p>
              </div>
              <span className="hv-panel-icon" aria-hidden="true">
                <Award size={21} />
              </span>
            </div>

            <div className="hv-cred-list">
              {highlightedCreds.map((cred) => (
                <Link
                  href={`/en/credentials/${cred.slug}`}
                  className="hv-cred-row"
                  key={cred.slug}
                >
                  <span className="hv-cred-mark" aria-hidden="true">
                    <BadgeCheck size={18} />
                  </span>
                  <div className="hv-cred-info">
                    <strong>{cred.titleEn}</strong>
                    <small>
                      {cred.issuerEn} · {cred.dateEn}
                    </small>
                  </div>
                  <ArrowUpRight size={15} className="hv-cred-arrow" aria-hidden="true" />
                </Link>
              ))}
            </div>

            <div className="hv-panel-foot">
              <Link href="/en/credentials" className="hv-more-link">
                <span>All credentials ({allCredentials.length})</span>
                <ArrowUpRight size={15} aria-hidden="true" />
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
              Let’s build something <em>worth securing.</em>
            </h2>
            <p>
              Open to professional connections, technical project discussions, security research,
              and engineering collaboration.
            </p>
            <div className="hv-connect-actions">
              <Link href="/en/contact" className="hv-btn hv-btn-light">
                <span>Get in Touch</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/en/cv" className="hv-btn hv-btn-outline-light">
                <FileText size={16} aria-hidden="true" />
                <span>View CV</span>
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
