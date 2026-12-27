import './labs-theme.css';
import {siteUrl} from '../../lib/site';
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import LabsExplorer from './LabsExplorer';
import LabsExplorerEnglish from './LabsExplorerEnglish';
import {localizedAlternates,localizedOpenGraph} from '../../lib/seo';
import { labs, labFilters } from '../../data/labs-directory';
import {getCmsCollection,toCmsLab} from '../../lib/cms';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const en = (await cookies()).get('portfolio-locale')?.value === 'en';
  const title = en ? 'Applied Security Labs' : 'المعامل التطبيقية';
  const description = en
    ? 'Explore practical cybersecurity labs for network defense, penetration testing, forensics, malware analysis, application security, cloud, and AI.'
    : 'مسارات تطبيقية في أمن الويب والشبكات والتحقيق الرقمي وتحليل البرمجيات الخبيثة ضمن بيئات اختبار معزولة ومصرح بها.';
  return {title,description,alternates:localizedAlternates('/labs',en?'en':'ar'),openGraph:{...localizedOpenGraph(en),type:'website',title,description,url:siteUrl+'/'+(en?'en':'ar')+'/labs',images:[{url:'/opengraph-image',width:1200,height:630,alt:title}]},twitter:{card:'summary_large_image',title,description,images:['/opengraph-image']}};
}

export default async function LabsPage() {
  const en = (await cookies()).get('portfolio-locale')?.value === 'en';
  const locale = en ? 'en' : 'ar';
  const collection = await getCmsCollection('lab', locale);
  const cmsLabs = collection.records.map(record => toCmsLab(record, labs.find(item => item.id === record.slug), locale));
  const byId = new Map(cmsLabs.map(item => [item.id, item]));
  const mergedLabs = [
    ...labs.map(item => byId.get(item.id) ?? item),
    ...cmsLabs.filter(item => !labs.some(existing => existing.id === item.id))
  ].filter(item => !collection.archivedSlugs.includes(item.id));
  const filters = [...new Set([...labFilters, ...mergedLabs.map(item => item.category)])];
  return en ? <LabsExplorerEnglish labs={mergedLabs} filters={filters} /> : <LabsExplorer labs={mergedLabs} filters={filters} />;
}
