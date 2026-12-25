'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Github, GraduationCap, Linkedin, Mail, Send } from 'lucide-react';

type Locale = 'ar' | 'en';

export default function SiteFooter({ locale = 'ar' }: { locale?: Locale }) {
  const rawPath = usePathname() || '/';
  const current = rawPath.replace(/^\/(ar|en)(?=\/|$)/, '') || '/';
  const activeLocale = locale;
  const en = activeLocale === 'en';
  const base = `/${activeLocale}`;
  const altLocale = en ? 'ar' : 'en';
  const altHref = `/${altLocale}${current === '/' ? '' : current}`;

  return (
    <footer className="ak-footer" dir={en ? 'ltr' : 'rtl'}>
      <div className="ak-footer-inner">
        <div className="ak-footer-grid">
          <div>
            <Link href={base} className="ak-brand">
              <span className="ak-brand-mark" aria-hidden="true">AK</span>
              <span className="ak-brand-text">
                <strong>ARFAT ALKAMLI</strong>
                <small>{en ? 'Cybersecurity & Software' : 'أمن سيبراني وبرمجيات'}</small>
              </span>
            </Link>
            <p className="ak-footer-bio">
              {en
                ? 'Independent technology portfolio documenting cybersecurity study, defensive engineering labs, research proposals, and practical software projects.'
                : 'ملف مهني تقني مستقل يوثّق مسار دراسة الأمن السيبراني، والمعامل الدفاعية، والمقترحات البحثية، والمشاريع البرمجية التطبيقية.'}
            </p>
            <a
              className="ak-footer-orcid"
              href="https://orcid.org/0009-0008-1348-5146"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="ak-orcid-dot" aria-hidden="true">iD</span>
              <span>0009-0008-1348-5146</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>

          <div className="ak-footer-col">
            <h3>{en ? 'Explore' : 'استكشف الموقع'}</h3>
            <ul>
              <li><Link href={base}>{en ? 'Home' : 'الرئيسية'}</Link></li>
              <li><Link href={`${base}/about`}>{en ? 'About Me' : 'نبذة عني'}</Link></li>
              <li><Link href={`${base}/projects`}>{en ? 'Projects' : 'المشاريع'}</Link></li>
              <li><Link href={`${base}/skills`}>{en ? 'Skills Directory' : 'دليل المهارات'}</Link></li>
              <li><Link href={`${base}/cv`}>{en ? 'Engineering CV' : 'السيرة الذاتية'}</Link></li>
            </ul>
          </div>

          <div className="ak-footer-col">
            <h3>{en ? 'Evidence & Work' : 'المعرفة والأدلة'}</h3>
            <ul>
              <li><Link href={`${base}/labs`}>{en ? 'Security Labs' : 'المعامل التطبيقية'}</Link></li>
              <li><Link href={`${base}/research`}>{en ? 'Research Proposals' : 'الأبحاث والدراسات'}</Link></li>
              <li><Link href={`${base}/credentials`}>{en ? 'Credentials Center' : 'مركز الشهادات'}</Link></li>
              <li><Link href={`${base}/organizations/edunivora`}>{en ? 'EduNivora' : 'مبادرة EduNivora'}</Link></li>
            </ul>
          </div>

          <div className="ak-footer-col">
            <h3>{en ? 'Connect' : 'قنوات التواصل'}</h3>
            <ul>
              <li>
                <Link href={`${base}/contact`}>
                  <Mail size={14} aria-hidden="true" />
                  <span>{en ? 'Contact Form' : 'نموذج التواصل'}</span>
                </Link>
              </li>
              <li>
                <a href="https://github.com/arfat-alkamly" target="_blank" rel="noopener noreferrer">
                  <Github size={14} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/arfat-alkamly-399676409" target="_blank" rel="noopener noreferrer">
                  <Linkedin size={14} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a href="https://www.credly.com/users/arfat-alkamly" target="_blank" rel="noopener noreferrer">
                  <GraduationCap size={14} aria-hidden="true" />
                  <span>Credly</span>
                </a>
              </li>
              <li>
                <a href="https://t.me/A_AB_ALK" target="_blank" rel="noopener noreferrer">
                  <Send size={14} aria-hidden="true" />
                  <span>Telegram</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="ak-footer-bottom">
          <small>
            © {new Date().getFullYear()} {en ? 'Arfat Alkamli · All rights reserved.' : 'عرفات الكاملي · جميع الحقوق محفوظة.'}
          </small>
          <span className="ak-footer-tagline">BUILDING SYSTEMS. SECURING THE FUTURE.</span>
          <div className="ak-footer-lang">
            <a href={altHref} lang={altLocale}>
              {en ? 'التبديل إلى العربية' : 'Switch to English'}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
