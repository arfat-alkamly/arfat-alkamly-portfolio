import { allCredentials } from '../data/credentials';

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

export function credentialsJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Digital Credentials of Arfat Alkamli',
    numberOfItems: allCredentials.length,
    itemListElement: allCredentials.map((credential, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'EducationalOccupationalCredential',
        name: credential.titleEn,
        description: credential.summaryEn,
        identifier: credential.badgeId ?? credential.credentialCode,
        dateCreated: credential.dateEn,
        credentialCategory: credential.kind === 'professional' ? 'Digital badge' : 'Workshop completion certificate',
        recognizedBy: {
          '@type': 'Organization',
          name: credential.issuerEn,
        },
        url: `${siteUrl}/ar/credentials/${credential.slug}`,
        ...(credential.verifyUrl ? { sameAs: credential.verifyUrl } : {}),
        ...(credential.skills ? { competencyRequired: credential.skills } : {}),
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


import type { ResearchProposal } from '../data/research-proposals';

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
