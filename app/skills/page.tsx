import './skills-theme.css';
import {siteUrl} from '../../lib/site';
import type {Metadata} from 'next';
import {cookies} from 'next/headers';
import SkillsExplorer from './SkillsExplorer';
import SkillsExplorerEnglish from './SkillsExplorerEnglish';
import {localizedAlternates,localizedOpenGraph} from '../../lib/seo';
export async function generateMetadata():Promise<Metadata>{
 const en=(await cookies()).get('portfolio-locale')?.value==='en';
 const title=en?'Skills & Capabilities':'المهارات والقدرات';
 const description=en?'Interactive directory of technical skills across software engineering, cybersecurity, networking, systems, and applied research.':'خريطة تفاعلية للمهارات التقنية في البرمجة والأمن السيبراني والشبكات والأنظمة والبحث التطبيقي.';
 return {title,description,alternates:localizedAlternates('/skills',en?'en':'ar'),openGraph:{...localizedOpenGraph(en),type:'website',title,description,url:siteUrl+'/'+(en?'en':'ar')+'/skills',images:[{url:'/opengraph-image',width:1200,height:630,alt:title}]},twitter:{card:'summary_large_image',title,description,images:['/opengraph-image']}};
}
export default async function SkillsPage(){const en=(await cookies()).get('portfolio-locale')?.value==='en';return en?<SkillsExplorerEnglish locale="en"/>:<SkillsExplorer locale="ar"/>;}
