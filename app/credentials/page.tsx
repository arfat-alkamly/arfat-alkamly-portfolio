import type { Metadata } from 'next';
import {siteUrl} from '../../lib/site';
import { cookies } from 'next/headers';
import Script from 'next/script';
import CredentialsCenter from '../../components/CredentialsCenter';
import {allCredentials} from '../../data/credentials';
import {getCmsCollection,mergeCmsBySlug,toCmsCredential} from '../../lib/cms';

export const revalidate = 60;
import {localizedAlternates,localizedOpenGraph} from '../../lib/seo';
import { credentialsJsonLd } from '../../lib/structured-data';

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await cookies()).get('portfolio-locale')?.value === 'en' ? 'en' : 'ar';
  const en = locale === 'en';
  const title = en ? 'Professional Credentials Center' : 'مركز الشهادات والاعتمادات الرقمية';
  const description = en
    ? 'Browse professional credentials and completed workshops. Open each record for its certificate, details, acquired skills, and verification.'
    : 'تصفح الشهادات المهنية والورش المكتملة، وافتح كل سجل لمشاهدة الوثيقة والتفاصيل والمهارات وبيانات التحقق.';
  const url = siteUrl + '/' + locale + '/credentials';
  return {title,description,alternates:localizedAlternates('/credentials',locale),openGraph:{...localizedOpenGraph(en),type:'website',title,description,url,images:[{url:'/opengraph-image',width:1200,height:630,alt:title}]},twitter:{card:'summary_large_image',title,description,images:['/opengraph-image']}};
}

export default async function CredentialsPage() {
  const locale = (await cookies()).get('portfolio-locale')?.value === 'en' ? 'en' : 'ar';
  const collection = await getCmsCollection('credential', locale);
  const credentials = mergeCmsBySlug(allCredentials, collection, (record, previous) => toCmsCredential(record, previous, locale));
  const structuredData = credentialsJsonLd(locale, credentials);
  return (
    <>
      <Script
        id="credentials-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <CredentialsCenter locale={locale} credentials={credentials} />
    </>
  );
}
