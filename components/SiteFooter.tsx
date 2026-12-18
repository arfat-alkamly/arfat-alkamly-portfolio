'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
type Locale='ar'|'en';
export default function SiteFooter({locale='ar'}:{locale?:Locale}){
 const pathname=usePathname()||'/';
 // Middleware rewrites locale-prefixed URLs, so pathname cannot reliably identify the locale.
 const activeLocale=locale;
 const en=activeLocale==='en';
 const home=`/${activeLocale}`;
 return <footer className="site-footer site-shell" dir={en?'ltr':'rtl'}>
  <Link href={home} className="site-logo"><span>AK</span><b>ARFAT ALKAMLI</b></Link>
  <small>© {new Date().getFullYear()} {en?'Arfat Alkamli · All rights reserved':'عرفات الكاملي · جميع الحقوق محفوظة'}</small>
  <nav className="site-footer-nav" aria-label={en?'Footer navigation':'روابط التذييل'}>
   <Link href={home}>{en?'Home':'الرئيسية'}</Link>
   <Link href={`/${activeLocale}/projects`}>{en?'Projects':'المشاريع'}</Link>
   <Link href={`/${activeLocale}/skills`}>{en?'Skills':'المهارات'}</Link>
   <Link href={`/${activeLocale}/contact`}>{en?'Contact':'التواصل'}</Link>
  </nav>
 </footer>;
}
