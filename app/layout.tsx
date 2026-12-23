import type {Metadata,Viewport} from 'next';
import {cookies,headers} from 'next/headers';
import './globals.css';
import '../components/LanguageStyles.css';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import {localizedAlternates} from '../lib/seo';
const siteUrl='https://arfat-phi.vercel.app';
const personJsonLd={
 '@context':'https://schema.org','@type':'Person',name:'عرفات الكاملي',alternateName:'Arfat Alkamli',url:siteUrl,
 jobTitle:'Cybersecurity & Networks Student',description:'طالب أمن سيبراني وشبكات ومطوّر مشاريع تقنية مستقل، يركز على الأمن الدفاعي والشبكات وتطوير البرمجيات والتعلم التطبيقي.',
 email:'mailto:alkamlyrfat@gmail.com',sameAs:['https://github.com/arfat-alkamly','https://www.linkedin.com/in/arfat-alkamly-399676409','https://www.credly.com/users/arfat-alkamly','https://orcid.org/0009-0008-1348-5146'],
 knowsAbout:['Cybersecurity','Cybersecurity and Networks','Defensive Security','Network Security','Software Development','Digital Forensics Fundamentals','Cryptography','Python','Cloud Computing Fundamentals']
};
export async function generateMetadata():Promise<Metadata>{
 const locale=(await cookies()).get('portfolio-locale')?.value==='en'?'en':'ar';
 const en=locale==='en';
 const title=en?'Arfat Alkamli | Cybersecurity & Software':'عرفات الكاملي | الأمن السيبراني والتقنية';
 const description=en?'Cybersecurity and Networks student focused on defensive security, security research, software development and digital forensics.':'طالب أمن سيبراني وشبكات مهتم بالأمن الدفاعي والبحث الأمني وتطوير البرمجيات والتحليل الجنائي الرقمي.';
 return {
  metadataBase:new URL(siteUrl),title:{default:title,template:en?'%s | Arfat Alkamli':'%s | عرفات الكاملي'},description,
  applicationName:'ARFAT ALKAMLI',keywords:['Arfat Alkamli','عرفات الكاملي','Cybersecurity Yemen','Defensive Security','Security Research','Software Development','DFIR'],
  authors:[{name:'Arfat Alkamli',url:siteUrl}],alternates:localizedAlternates('/',locale),
  openGraph:{type:'website',locale:en?'en_US':'ar_YE',url:siteUrl+'/'+locale,siteName:'ARFAT ALKAMLI',title,description,images:[{url:'/opengraph-image',width:1200,height:630,alt:en?'Arfat Alkamli — Cybersecurity & Technology':'عرفات الكاملي — الأمن السيبراني والتقنية'}]},
  twitter:{card:'summary_large_image',title,description,images:['/opengraph-image']},robots:{index:true,follow:true}
 };
}
export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#EAF6FC'};
export default async function RootLayout({children}:{children:React.ReactNode}){
 const cookieStore=await cookies();
 const requestHeaders=await headers();
 const nonce=requestHeaders.get('x-nonce')||undefined;
 const locale=cookieStore.get('portfolio-locale')?.value==='en'?'en':'ar';
 return <html lang={locale} dir={locale==='ar'?'rtl':'ltr'}><body><SiteHeader locale={locale}/>{children}<SiteFooter locale={locale}/><script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(personJsonLd).replace(/</g,'\\u003c')}} /></body></html>;
}
