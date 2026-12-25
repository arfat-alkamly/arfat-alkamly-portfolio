import {cookies} from 'next/headers';
import {siteUrl} from '../../lib/site';
import './projects.css';
import ProjectsPageArabic from './ProjectsPageArabic';
import ProjectsExplorerEnglish from './ProjectsExplorerEnglish';
import type {Metadata} from 'next';
import {localizedAlternates,localizedOpenGraph} from '../../lib/seo';
import {projects,projectFilters} from '../../data/projects';
export async function generateMetadata():Promise<Metadata>{
 const en=(await cookies()).get('portfolio-locale')?.value==='en';
 const title=en?'Engineering Projects':'المشاريع الهندسية والتقنية';
 const description=en?'Selected cybersecurity, software engineering, and academic projects with technical context, documented contributions, and available evidence.':'مجموعة من المشاريع الشخصية والأكاديمية والتعاونية في الأمن السيبراني وهندسة البرمجيات، مع توضيح التقنيات والمساهمات والأدلة المتاحة.';
 return {title,description,alternates:localizedAlternates('/projects',en?'en':'ar'),openGraph:{...localizedOpenGraph(en),type:'website',title,description,url:siteUrl+'/'+(en?'en':'ar')+'/projects',images:[{url:'/opengraph-image',width:1200,height:630,alt:title}]},twitter:{card:'summary_large_image',title,description,images:['/opengraph-image']}};
}
export default async function ProjectsPage(){const en=(await cookies()).get('portfolio-locale')?.value==='en';return en?<ProjectsExplorerEnglish projects={projects} filters={projectFilters} locale="en"/>:<ProjectsPageArabic projects={projects} filters={projectFilters} locale="ar"/>}
