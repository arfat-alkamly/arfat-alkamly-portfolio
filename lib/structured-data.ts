import { allCredentials } from '../data/credentials';
import type { ResearchProposal } from '../data/research-proposals';

const siteUrl = 'https://arfat-phi.vercel.app';
const person = {
  '@type': 'Person',
  name: 'Arfat Alkamli',
  alternateName: 'عرفات الكاملي',
  jobTitle: 'Cybersecurity & Networks Student',
  description: 'Cybersecurity and Networks student and independent technology project developer focused on defensive security, networking, and practical software projects.',
  url: siteUrl,
  sameAs: [
    'https://github.com/arfat-alkamly',
    'https://www.linkedin.com/in/arfat-alkamly-399676409',
    'https://www.credly.com/users/arfat-alkamly',
    'https://orcid.org/0009-0008-1348-5146',
  ],
};

export function credentialsJsonLd(locale: 'ar' | 'en' = 'ar') {
  const en = locale === 'en';
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: en ? 'Digital Credentials of Arfat Alkamli' : 'الشهادات والاعتمادات الرقمية لعرفات الكاملي',
    description: en
      ? 'Professional digital badges and completed workshop certificates, with issuer and verification details where available.'
      : 'الشارات المهنية الرقمية وشهادات الورش المكتملة، مع بيانات الجهات المانحة والتحقق عند توفرها.',
    inLanguage: locale,
    numberOfItems: allCredentials.length,
    itemListElement: allCredentials.map((credential, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'EducationalOccupationalCredential',
        name: en ? credential.titleEn : credential.titleAr,
        description: en ? credential.summaryEn : credential.summaryAr,
        identifier: credential.badgeId ?? credential.credentialCode,
        dateCreated: Number.isNaN(new Date(credential.dateEn).getTime())
          ? undefined
          : new Date(credential.dateEn).toISOString().slice(0, 10),
        credentialCategory: credential.kind === 'professional'
          ? (en ? 'Digital badge' : 'شارة رقمية')
          : (en ? 'Workshop completion certificate' : 'شهادة إتمام ورشة'),
        recognizedBy: {
          '@type': 'Organization',
          name: en ? credential.issuerEn : credential.issuerAr,
        },
        url: `${siteUrl}/${locale}/credentials/${credential.slug}`,
        inLanguage: locale,
        ...(credential.verifyUrl ? { sameAs: credential.verifyUrl } : {}),
        ...(en && credential.skills ? { competencyRequired: credential.skills } : {}),
        about: person,
      },
    })),
  };
}

export function projectJsonLd(
  project: { slug: string; name: string; summary: string; stack: string[]; repository?: string },
  locale: 'ar' | 'en' = 'ar',
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.name,
    description: project.summary,
    url: `${siteUrl}/${locale}/projects/${project.slug}`,
    inLanguage: locale,
    author: person,
    keywords: project.stack,
    ...(project.repository ? { codeRepository: project.repository } : {}),
  };
}


export function researchJsonLd(items: ResearchProposal[], locale: 'ar' | 'en' = 'ar') {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: locale === 'ar' ? 'مقترحات أبحاث الأمن السيبراني' : 'Cybersecurity research proposals',
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'CreativeWork',
        genre: 'Cybersecurity research proposal',
        name: item.title,
        description: item.summary,
        author: person,
        inLanguage: locale,
        isPartOf: { '@type': 'ResearchProject', name: 'Independent Cybersecurity Research Program' },
        creativeWorkStatus: item.status,
        keywords: item.tags,
        url: `${siteUrl}/${locale}/research#proposal-${item.id}`,
      },
    })),
  };
}
