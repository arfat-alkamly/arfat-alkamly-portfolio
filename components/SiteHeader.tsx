'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect} from 'react';
type Locale='ar'|'en';
const links=[['/','الرئيسية','Home'],['/about','نبذة','About'],['/skills','المهارات','Skills'],['/projects','المشاريع','Projects'],['/labs','المعامل','Labs'],['/research','الأبحاث','Research'],['/credentials','الشهادات','Credentials'],['/organizations/edunivora','المؤسسة','Organization'],['/contact','التواصل','Contact']] as const;
export default function SiteHeader({locale='ar'}:{locale?:Locale}){
 const rawPath=usePathname()||'/';
 const current=rawPath.replace(/^\/(ar|en)(?=\/|$)/,'')||'/';
 // The middleware rewrites /ar and /en URLs to unprefixed routes.
 // Keep the server-resolved locale authoritative; usePathname is only for active-link matching.
 const activeLocale=locale;
 const isEn=activeLocale==='en';
 const prefix=(href:string)=>href==='/'?`/${activeLocale}`:`/${activeLocale}${href}`;
 useEffect(()=>{
  document.documentElement.lang=activeLocale;
  document.documentElement.dir=isEn?'ltr':'rtl';
 },[activeLocale,isEn]);
 return <header className="site-header" dir={isEn?'ltr':'rtl'}>
  <Link href={prefix('/')} prefetch={true} className="site-logo"><span>AK</span><b>ARFAT ALKAMLI</b></Link>
  <nav className="site-nav-scroll" aria-label={isEn?'Main navigation':'التنقل الرئيسي'}>{links.map(([href,ar,en])=>{const active=current===href||(href!=='/'&&current.startsWith(href+'/'));return <Link key={href} href={prefix(href)} prefetch={true} aria-current={active?'page':undefined} className={active?'nav-active':''}>{isEn?en:ar}</Link>;})}</nav>
  <div className="site-language" role="group" aria-label={isEn?'Select language':'اختيار اللغة'}>
   <a href={`/en${current==='/'?'':current}`} lang="en" aria-current={isEn?'page':undefined}>EN</a>
   <span aria-hidden="true">|</span>
   <a href={`/ar${current==='/'?'':current}`} lang="ar" aria-current={!isEn?'page':undefined}>AR</a>
  </div>
 </header>;
}
