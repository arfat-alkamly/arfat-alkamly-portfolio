import type {Metadata} from 'next';
import {siteUrl} from '../../lib/site';
import {cookies} from 'next/headers';
import AboutTabs from './AboutTabs';
import AboutTabsEnglish from './AboutTabsEnglish';
import './about-theme.css';
import {localizedAlternates,localizedOpenGraph} from '../../lib/seo';
export async function generateMetadata():Promise<Metadata>{
 const en=(await cookies()).get('portfolio-locale')?.value==='en';
 const title=en?'About Me':'نبذة عني';
 const description=en?'Arfat Alkamli’s profile: academic journey, areas of interest, projects, student leadership, and professional direction.':'الملف الشخصي لعرفات الكاملي: المسار الأكاديمي، مجالات الاهتمام، المشاريع، المسؤولية العلمية والرؤية المهنية.';
 const locale=en?'en':'ar';
 const image='/images/arfat-alkamali.jpg';
 const url=siteUrl+'/'+locale+'/about';
 return {title,description,alternates:localizedAlternates('/about',locale),openGraph:{...localizedOpenGraph(en),type:'profile',title,description,url,images:[{url:image,width:640,height:640,alt:en?'Arfat Alkamli':'عرفات الكاملي'}]},twitter:{card:'summary_large_image',title,description,images:[image]}};
}
export default async function AboutPage(){const locale=(await cookies()).get('portfolio-locale')?.value==='en'?'en':'ar';return locale==='en'?<AboutTabsEnglish/>:<AboutTabs locale={locale}/>}
