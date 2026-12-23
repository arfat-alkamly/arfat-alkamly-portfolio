import './labs-theme.css';
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import LabsExplorer from './LabsExplorer';
import LabsExplorerEnglish from './LabsExplorerEnglish';
import {localizedAlternates} from '../../lib/seo';
import { labs, labFilters } from '../../data/labs-directory';

export async function generateMetadata(): Promise<Metadata> {
  const en = (await cookies()).get('portfolio-locale')?.value === 'en';
  const title = en ? 'Applied Security Labs' : 'المعامل التطبيقية';
  const description = en
    ? 'Explore structured cybersecurity lab tracks for network defense, penetration testing, digital forensics, malware analysis, application security, cryptography, cloud security, and AI security.'
    : 'معامل الأمن السيبراني التطبيقية: اختبار أمن الويب، Active Directory، تحليل حركة الشبكة، أمن الشبكات اللاسلكية، وتحليل البرمجيات الخبيثة ضمن بيئات معزولة ومصرح بها.';
  return {title,description,alternates:localizedAlternates('/labs',en?'en':'ar'),openGraph:{type:'website',title,description,url:'https://arfat-phi.vercel.app/'+(en?'en':'ar')+'/labs',images:[{url:'/opengraph-image',width:1200,height:630,alt:title}]},twitter:{card:'summary_large_image',title,description,images:['/opengraph-image']}};
}

export default async function LabsPage() {
  const en = (await cookies()).get('portfolio-locale')?.value === 'en';
  return en ? <LabsExplorerEnglish labs={labs} filters={labFilters} /> : <LabsExplorer labs={labs} filters={labFilters} />;
}
