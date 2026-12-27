'use client';

import CredentialsDirectory from './CredentialsDirectory';
import type { CredentialRecord } from '../data/credentials';

type Locale = 'ar' | 'en';

function CredentialMark() {
  return (
    <div className="credential-center-mark" aria-hidden="true">
      <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="15" y="9" width="42" height="48" rx="7" stroke="currentColor" strokeWidth="2.5" />
        <path d="M25 23H47M25 32H47M25 41H40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="48" cy="51" r="9" fill="#E0F2FE" stroke="currentColor" strokeWidth="2.2" />
        <path d="m44.5 51 2.3 2.3 4.7-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export default function CredentialsCenter({ locale, credentials }: { locale: Locale; credentials: CredentialRecord[] }) {
  const en = locale === 'en';
  const professionalCount = credentials.filter((item) => item.kind === 'professional').length;
  const workshopCount = credentials.filter((item) => item.kind === 'workshop').length;
  return (
    <main id="main-content" className="content-page credentials-page">
      <header className="credentials-hero" dir={en ? 'ltr' : 'rtl'}>
        <div className="credentials-brand"><CredentialMark /><span /></div>
        <div className="credentials-hero-copy">
          <span className="eyebrow">PROFESSIONAL CREDENTIALS CENTER</span>
          <h1>{en ? 'Certificates & Digital Badges' : 'مركز الشهادات والاعتمادات الرقمية'}</h1>
          <p>
            {en
              ? 'A clear, searchable record of professional credentials and completed workshops. Open any item to view its certificate, details, acquired skills, and verification information.'
              : 'سجل منظم وقابل للبحث للشهادات المهنية والورش المكتملة. افتح أي شهادة لمشاهدة وثيقتها وتفاصيلها ومهاراتها وبيانات التحقق.'}
          </p>
        </div>
        <div className="credentials-verified"><span>✓</span> {en ? 'Credential records' : 'سجل الاعتمادات'}</div>
      </header>

      <section className="credentials-overview" dir={en ? 'ltr' : 'rtl'} aria-label={en ? 'Credential overview' : 'ملخص مركز الشهادات'}>
        <div className="credentials-overview-item credentials-overview-total"><span className="credentials-overview-icon" aria-hidden="true">✦</span><div><strong>{credentials.length.toString().padStart(2, '0')}</strong><span>{en ? 'Total records' : 'إجمالي السجلات'}</span></div></div>
        <div className="credentials-overview-item"><span className="credentials-overview-icon" aria-hidden="true">✓</span><div><strong>{professionalCount.toString().padStart(2, '0')}</strong><span>{en ? 'Digital credentials' : 'اعتمادات رقمية'}</span></div></div>
        <div className="credentials-overview-item"><span className="credentials-overview-icon" aria-hidden="true">◇</span><div><strong>{workshopCount.toString().padStart(2, '0')}</strong><span>{en ? 'Workshops & training' : 'ورش وبرامج تدريبية'}</span></div></div>
      </section>

      <section className="credentials-section" aria-labelledby="credentials-directory-title">
        <div className="credentials-section-heading" dir={en ? 'ltr' : 'rtl'}>
          <div>
            <span className="eyebrow">{en ? 'PROFESSIONAL DEVELOPMENT · 2026' : 'التطوير المهني · 2026'}</span>
            <h2 id="credentials-directory-title">{en ? 'All Certificates & Workshops' : 'جميع الشهادات والورش'}</h2>
          </div>
          <span className="credentials-count">{en ? `${credentials.length} RECORDS` : `${credentials.length} اعتمادًا`}</span>
        </div>
        <CredentialsDirectory locale={locale} credentials={credentials} />
      </section>
      <p className="disclaimer">
        {en
          ? 'Credential details are presented according to the available issuer and badge records. Verification links open the issuing platform where available.'
          : 'تُعرض تفاصيل كل اعتماد وفق بيانات الجهة المانحة وسجل الشارة المتاح. تفتح روابط التحقق منصة الجهة المانحة عند توفرها.'}
      </p>
    </main>
  );
}
