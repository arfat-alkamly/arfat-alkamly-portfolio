'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { CredentialCategory, CredentialRecord } from '../data/credentials';

type Locale = 'ar' | 'en';
type Filter = 'all' | CredentialCategory;

function credentialMatchesQuery(credential: CredentialRecord, normalizedQuery: string) {
  if (!normalizedQuery) return true;
  const searchable = [
    credential.titleEn,
    credential.titleAr,
    credential.issuerEn,
    credential.issuerAr,
    credential.programEn,
    credential.programAr,
    credential.summaryEn,
    credential.summaryAr,
    credential.descriptionEn,
    credential.descriptionAr,
    credential.slug,
    credential.badgeId,
    credential.credentialCode,
    ...filters.filter((filter) => filter.value === credential.category).flatMap((filter) => [filter.ar, filter.en]),
    ...(credential.skills ?? []),
    ...(credential.competencies ?? []).flatMap((item) => [
      item.titleEn,
      item.titleAr,
      item.descriptionEn,
      item.descriptionAr,
    ]),
  ].filter(Boolean).join(' ').toLocaleLowerCase();
  return searchable.includes(normalizedQuery);
}

const filters: { value: Filter; ar: string; en: string }[] = [
  { value: 'all', ar: 'الكل', en: 'All' },
  { value: 'cybersecurity', ar: 'الأمن السيبراني', en: 'Cybersecurity' },
  { value: 'networking', ar: 'الشبكات', en: 'Networking' },
  { value: 'programming', ar: 'البرمجة', en: 'Programming' },
  { value: 'ai', ar: 'الذكاء الاصطناعي', en: 'Artificial Intelligence' },
  { value: 'digital', ar: 'المهارات الرقمية', en: 'Digital Skills' },
  { value: 'entrepreneurship', ar: 'ريادة الأعمال', en: 'Entrepreneurship' },
];

export default function CredentialsDirectory({ locale, credentials }: { locale: Locale; credentials: CredentialRecord[] }) {
  const en = locale === 'en';
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<Filter>('all');

  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return credentials.filter((credential) => {
      const matchesFilter = activeFilter === 'all' || credential.category === activeFilter;
      return matchesFilter && credentialMatchesQuery(credential, normalized);
    });
  }, [activeFilter, query, credentials]);

  const professional = filtered.filter((item) => item.kind === 'professional');
  const workshops = filtered.filter((item) => item.kind === 'workshop');
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const matchingQueryRecords = credentials.filter((credential) => credentialMatchesQuery(credential, normalizedQuery));
  const filterCounts: Record<Filter, number> = {
    all: matchingQueryRecords.length,
    cybersecurity: matchingQueryRecords.filter((item) => item.category === 'cybersecurity').length,
    networking: matchingQueryRecords.filter((item) => item.category === 'networking').length,
    programming: matchingQueryRecords.filter((item) => item.category === 'programming').length,
    ai: matchingQueryRecords.filter((item) => item.category === 'ai').length,
    digital: matchingQueryRecords.filter((item) => item.category === 'digital').length,
    entrepreneurship: matchingQueryRecords.filter((item) => item.category === 'entrepreneurship').length,
  };
  const countLabel = en
    ? `${filtered.length} of ${credentials.length} credentials`
    : `${filtered.length} من أصل ${credentials.length} شهادة وورشة`;

  const renderRows = (items: CredentialRecord[], offset: number) => (
    <div className="credential-directory-list">
      {items.map((credential, index) => {
        const title = en ? credential.titleEn : credential.titleAr;
        const summary = en ? credential.summaryEn : credential.summaryAr;
        const issuer = en ? credential.issuerEn : credential.issuerAr;
        const date = en ? credential.dateEn : credential.dateAr;
        const href = `/${locale}/credentials/${credential.slug}`;
        return (
          <article className="credential-directory-row" key={credential.slug}>
            <Link
              className="credential-directory-thumb"
              href={href}
              aria-label={en ? `Open ${title} details` : `فتح تفاصيل ${title}`}
              tabIndex={0}
            >
              {credential.image ? <Image src={credential.image} alt={en ? `Certificate preview: ${title}` : `معاينة شهادة: ${title}`} fill sizes="(max-width: 760px) 100px, 148px" /> : <span className="credential-directory-image-placeholder" aria-hidden="true">CERTIFICATE</span>}
              <span aria-hidden="true">{en ? 'OPEN' : 'عرض'}</span>
            </Link>
            <div className="credential-directory-content">
              <div className="credential-directory-topline">
                <span className="credential-directory-index">
                  {credential.kind === 'professional' ? 'CREDENTIAL' : 'WORKSHOP'} / {String(offset + index + 1).padStart(2, '0')}
                </span>
                <span className={credential.kind === 'professional' ? 'credential-directory-status is-verified' : 'credential-directory-status is-completed'}>
                  <i aria-hidden="true">{credential.kind === 'professional' ? '✓' : '•'}</i>
                  {en ? (credential.kind === 'professional' ? 'Verified badge' : 'Completed') : (credential.kind === 'professional' ? 'شارة موثقة' : 'مكتملة')}
                </span>
              </div>
              <h3><Link href={href}>{title}</Link></h3>
              <p className="credential-directory-summary">{summary}</p>
              <div className="credential-directory-meta">
                <span>{issuer}</span>
                <span>{date}</span>
              </div>
              <div className="credential-directory-bottom">
                <div className="credential-directory-tags">
                  {(credential.skills ?? []).slice(0, 3).map((skill) => <span key={skill}>{skill}</span>)}
                  {credential.kind === 'workshop' && <span>{en ? 'SHIRAA 2026' : 'شراع 2026'}</span>}
                </div>
                <Link className="credential-directory-open" href={href}>
                  {en ? 'View details' : 'عرض التفاصيل'} <span aria-hidden="true">{en ? '→' : '←'}</span>
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );

  return (
    <section className="credential-directory" dir={en ? 'ltr' : 'rtl'} aria-label={en ? 'Credential directory' : 'دليل الشهادات'}>
      <div className="credential-directory-tools">
        <div className="credential-directory-search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
          <input
            type="search"
            aria-label={en ? 'Search credentials' : 'البحث في الشهادات'}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={en ? 'Search by certificate, skill, or issuer…' : 'ابحث باسم الشهادة أو المهارة أو الجهة المانحة…'}
          />
          {query && <button type="button" onClick={() => setQuery('')} aria-label={en ? 'Clear search' : 'مسح البحث'}>×</button>}
        </div>
        <span className="credential-directory-result-count" aria-live="polite">{countLabel}</span>
      </div>

      <div className="credential-directory-filters" role="group" aria-label={en ? 'Filter by field' : 'تصفية حسب المجال'}>
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className={activeFilter === filter.value ? 'is-active' : ''}
            aria-pressed={activeFilter === filter.value}
            onClick={() => setActiveFilter(filter.value)}
          >
            <span>{en ? filter.en : filter.ar}</span>
            <small aria-label={en ? `${filterCounts[filter.value]} results` : `${filterCounts[filter.value]} نتائج`}>{filterCounts[filter.value]}</small>
          </button>
        ))}
      </div>

      {professional.length > 0 && (
        <section className="credential-directory-group" aria-labelledby="professional-credentials-heading">
          <header className="credential-directory-group-heading">
            <div>
              <span>{en ? 'PROFESSIONAL LEARNING' : 'المسارات والشهادات المهنية'}</span>
              <h3 id="professional-credentials-heading">{en ? 'Professional Credentials' : 'الشهادات المهنية'}</h3>
            </div>
            <strong>{String(professional.length).padStart(2, '0')}</strong>
          </header>
          {renderRows(professional, 0)}
        </section>
      )}

      {workshops.length > 0 && (
        <section className="credential-directory-group" aria-labelledby="workshop-credentials-heading">
          <header className="credential-directory-group-heading">
            <div>
              <span>SHIRAA 2026 · ARAB AI HACKATHON</span>
              <h3 id="workshop-credentials-heading">{en ? 'Workshops & Training Programs' : 'ورش العمل والبرامج التأهيلية'}</h3>
            </div>
            <strong>{String(workshops.length).padStart(2, '0')}</strong>
          </header>
          {renderRows(workshops, professional.length)}
        </section>
      )}

      {filtered.length === 0 && (
        <div className="credential-directory-empty" role="status">
          <strong>{en ? 'No matching credentials' : 'لا توجد شهادات مطابقة'}</strong>
          <p>{en ? 'Try another title, skill, or category.' : 'جرّب اسمًا أو مهارة أو تصنيفًا آخر.'}</p>
          <button type="button" onClick={() => { setQuery(''); setActiveFilter('all'); }}>{en ? 'Reset filters' : 'إعادة ضبط البحث'}</button>
        </div>
      )}
    </section>
  );
}
