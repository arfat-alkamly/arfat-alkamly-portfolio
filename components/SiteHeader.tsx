'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, FileText, Github, GraduationCap, Linkedin, Menu, X } from 'lucide-react';

type Locale = 'ar' | 'en';

const links = [
  ['/', 'الرئيسية', 'Home'],
  ['/about', 'نبذة', 'About'],
  ['/skills', 'المهارات', 'Skills'],
  ['/projects', 'المشاريع', 'Projects'],
  ['/labs', 'المعامل', 'Labs'],
  ['/research', 'الأبحاث', 'Research'],
  ['/credentials', 'الشهادات', 'Credentials'],
  ['/organizations/edunivora', 'المؤسسة', 'EduNivora'],
  ['/contact', 'التواصل', 'Contact'],
] as const;

export default function SiteHeader({ locale = 'ar' }: { locale?: Locale }) {
  const rawPath = usePathname() || '/';
  const current = rawPath.replace(/^\/(ar|en)(?=\/|$)/, '') || '/';
  const activeLocale = locale;
  const isEn = activeLocale === 'en';
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const prefix = (href: string) => (href === '/' ? `/${activeLocale}` : `/${activeLocale}${href}`);
  const ArrowIcon = isEn ? ArrowUpRight : ArrowUpLeft;

  useEffect(() => {
    document.documentElement.lang = activeLocale;
    document.documentElement.dir = isEn ? 'ltr' : 'rtl';
  }, [activeLocale, isEn]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [rawPath]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`ak-header${scrolled ? ' is-scrolled' : ''}`} dir={isEn ? 'ltr' : 'rtl'}>
        <div className="ak-header-inner">
          <Link
            href={prefix('/')}
            prefetch={true}
            className="ak-brand"
            aria-label={isEn ? 'Arfat Alkamli — Home' : 'عرفات الكاملي — الرئيسية'}
          >
            <span className="ak-brand-mark" aria-hidden="true">AK</span>
            <span className="ak-brand-text">
              <strong>ARFAT ALKAMLI</strong>
              <small>{isEn ? 'Cybersecurity & Software' : 'أمن سيبراني وبرمجيات'}</small>
            </span>
          </Link>

          <nav className="ak-nav" aria-label={isEn ? 'Main navigation' : 'التنقل الرئيسي'}>
            {links.map(([href, ar, en]) => {
              const active = current === href || (href !== '/' && current.startsWith(`${href}/`));
              return (
                <Link
                  key={href}
                  href={prefix(href)}
                  prefetch={true}
                  aria-current={active ? 'page' : undefined}
                  className={active ? 'is-active' : undefined}
                >
                  {isEn ? en : ar}
                </Link>
              );
            })}
          </nav>

          <div className="ak-header-actions">
            <Link href={prefix('/cv')} className="ak-cv-pill">
              <FileText size={14} aria-hidden="true" />
              <span>{isEn ? 'CV' : 'السيرة'}</span>
            </Link>

            <div className="ak-lang-switch" role="group" aria-label={isEn ? 'Select language' : 'اختيار اللغة'}>
              <a href={`/ar${current === '/' ? '' : current}`} lang="ar" aria-current={!isEn ? 'page' : undefined}>
                AR
              </a>
              <a href={`/en${current === '/' ? '' : current}`} lang="en" aria-current={isEn ? 'page' : undefined}>
                EN
              </a>
            </div>

            <button
              type="button"
              className="ak-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="ak-mobile-drawer"
              aria-label={menuOpen ? (isEn ? 'Close navigation menu' : 'إغلاق القائمة') : isEn ? 'Open navigation menu' : 'فتح القائمة'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <>
          <div className="ak-drawer-backdrop" aria-hidden="true" onClick={() => setMenuOpen(false)} />
          <aside
            id="ak-mobile-drawer"
            className="ak-drawer"
            dir={isEn ? 'ltr' : 'rtl'}
            role="dialog"
            aria-modal="true"
            aria-label={isEn ? 'Mobile navigation' : 'قائمة التنقل'}
          >
            <div className="ak-drawer-head">
              <Link href={prefix('/')} className="ak-brand" onClick={() => setMenuOpen(false)}>
                <span className="ak-brand-mark" aria-hidden="true">AK</span>
                <span className="ak-brand-text">
                  <strong>ARFAT ALKAMLI</strong>
                  <small>{isEn ? 'Portfolio' : 'الملف المهني'}</small>
                </span>
              </Link>
              <button
                type="button"
                className="ak-menu-btn"
                aria-label={isEn ? 'Close navigation menu' : 'إغلاق القائمة'}
                onClick={() => setMenuOpen(false)}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav className="ak-drawer-links" aria-label={isEn ? 'Mobile menu links' : 'روابط القائمة'}>
              {links.map(([href, ar, en]) => {
                const active = current === href || (href !== '/' && current.startsWith(`${href}/`));
                return (
                  <Link
                    key={href}
                    href={prefix(href)}
                    aria-current={active ? 'page' : undefined}
                    className={active ? 'is-active' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{isEn ? en : ar}</span>
                    <ArrowIcon size={16} aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>

            <div className="ak-drawer-foot">
              <Link href={prefix('/cv')} className="ak-drawer-cv" onClick={() => setMenuOpen(false)}>
                <FileText size={16} aria-hidden="true" />
                <span>{isEn ? 'View Engineering CV' : 'عرض السيرة الذاتية'}</span>
              </Link>
              <div className="ak-drawer-social">
                <a href="https://github.com/arfat-alkamly" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github size={17} aria-hidden="true" />
                </a>
                <a href="https://www.linkedin.com/in/arfat-alkamly-399676409" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin size={17} aria-hidden="true" />
                </a>
                <a href="https://www.credly.com/users/arfat-alkamly" target="_blank" rel="noopener noreferrer" aria-label="Credly">
                  <GraduationCap size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
