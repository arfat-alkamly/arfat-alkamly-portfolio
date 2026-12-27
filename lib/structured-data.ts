import { allCredentials } from '../data/credentials';
import type { CredentialRecord } from '../data/credentials';
import type { ResearchProposal } from '../data/research-proposals';

import {siteUrl} from './site';
export function personJsonLd(locale: 'ar' | 'en' = 'ar') {
  const en = locale === 'en';
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: en ? 'Arfat Alkamli' : 'عرفات الكاملي',
    alternateName: en ? 'عرفات الكاملي' : 'Arfat Alkamli',
    jobTitle: 'Cybersecurity & Networks Student',
    description: en
      ? 'Cybersecurity and Networks student and independent technology project developer focused on defensive security, networking, and practical software projects.'
      : 'طالب أمن سيبراني وشبكات ومطوّر مشاريع تقنية مستقل، يركز على الأمن الدفاعي والشبكات وتطوير البرمجيات والتعلم التطبيقي.',
    url: siteUrl,
    email: 'mailto:alkamlyrfat@gmail.com',
    sameAs: [
      'https://github.com/arfat-alkamly',
      'https://www.linkedin.com/in/arfat-alkamly-399676409',
      'https://www.credly.com/users/arfat-alkamly',
      'https://orcid.org/0009-0008-1348-5146',
    ],
    knowsAbout: [
      'Cybersecurity',
      'Cybersecurity and Networks',
      'Defensive Security',
      'Network Security',
      'Software Development',
      'Digital Forensics Fundamentals',
      'Cryptography',
      'Python',
      'Cloud Computing Fundamentals',
    ],
    inLanguage: locale,
  };
}

export function credentialsJsonLd(locale: 'ar' | 'en' = 'ar', credentials: CredentialRecord[] = allCredentials) {
  const en = locale === 'en';
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: en ? 'Digital Credentials of Arfat Alkamli' : 'الشهادات والاعتمادات الرقمية لعرفات الكاملي',
    description: en
      ? 'Professional digital badges and completed workshop certificates, with issuer and verification details where available.'
      : 'الشارات المهنية الرقمية وشهادات الورش المكتملة، مع بيانات الجهات المانحة والتحقق عند توفرها.',
    inLanguage: locale,
    numberOfItems: credentials.length,
    itemListElement: credentials.map((credential, index) => ({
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
        about: personJsonLd(locale),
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
    author: personJsonLd(locale),
    keywords: project.stack,
    ...(project.repository ? { codeRepository: project.repository } : {}),
  };
}


export function researchJsonLd(items: ResearchProposal[], locale: 'ar' | 'en' = 'ar') {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: locale === 'ar' ? 'مقترحات أبحاث الأمن السيبراني' : 'Cybersecurity research proposals',
    description: locale === 'ar' ? 'مقترحات بحثية مستقلة في الأمن السيبراني والهندسة الدفاعية.' : 'Independent research proposals in cybersecurity and defensive engineering.',
    inLanguage: locale,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'CreativeWork',
        genre: locale === 'ar' ? 'مقترح بحث في الأمن السيبراني' : 'Cybersecurity research proposal',
        name: item.title,
        description: item.summary,
        author: personJsonLd(locale),
        inLanguage: locale,
        isPartOf: { '@type': 'ResearchProject', name: locale === 'ar' ? 'البرنامج البحثي المستقل في الأمن السيبراني' : 'Independent Cybersecurity Research Program' },
        creativeWorkStatus: item.status,
        keywords: item.tags,
        url: `${siteUrl}/${locale}/research#proposal-${item.id}`,
      },
    })),
  };
}
