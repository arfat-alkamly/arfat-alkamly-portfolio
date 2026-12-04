'use client';

import CredentialsDirectory from './CredentialsDirectory';
import { allCredentials } from '../data/credentials';

type Locale = 'ar' | 'en';

function CiscoMark() {
  return (
    <div className="cisco-brand-mark" aria-label="Cisco">
      <svg viewBox="0 0 150 78" role="img" aria-hidden="true">
        <g fill="currentColor">
          <rect x="12" y="14" width="5" height="18" rx="2" />
          <rect x="27" y="5" width="5" height="27" rx="2" />
          <rect x="42" y="18" width="5" height="14" rx="2" />
          <rect x="57" y="1" width="5" height="31" rx="2" />
          <rect x="72" y="12" width="5" height="20" rx="2" />
          <rect x="87" y="1" width="5" height="31" rx="2" />
          <rect x="102" y="18" width="5" height="14" rx="2" />
          <rect x="117" y="5" width="5" height="27" rx="2" />
          <rect x="132" y="14" width="5" height="18" rx="2" />
        </g>
        <text x="75" y="67" textAnchor="middle" fill="currentColor" fontSize="25" fontWeight="800" letterSpacing="4">CISCO</text>
      </svg>
    </div>
  );
}

export default function CredentialsCenter({ locale }: { locale: Locale }) {
  const en = locale === 'en';
  const professionalCount = allCredentials.filter((item) => item.kind === 'professional').length;
  const workshopCount = allCredentials.filter((item) => item.kind === 'workshop').length;
  return (
    <main className="content-page credentials-page">
      <header className="credentials-hero" dir={en ? 'ltr' : 'rtl'}>
        <div className="credentials-brand"><CiscoMark /><span /></div>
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
        <div className="credentials-overview-item credentials-overview-total"><span className="credentials-overview-icon" aria-hidden="true">✦</span><div><strong>{allCredentials.length.toString().padStart(2, '0')}</strong><span>{en ? 'Total records' : 'إجمالي السجلات'}</span></div></div>
        <div className="credentials-overview-item"><span className="credentials-overview-icon" aria-hidden="true">✓</span><div><strong>{professionalCount.toString().padStart(2, '0')}</strong><span>{en ? 'Digital credentials' : 'اعتمادات رقمية'}</span></div></div>
        <div className="credentials-overview-item"><span className="credentials-overview-icon" aria-hidden="true">◇</span><div><strong>{workshopCount.toString().padStart(2, '0')}</strong><span>{en ? 'Workshops & training' : 'ورش وبرامج تدريبية'}</span></div></div>
      </section>

      <section className="credentials-section" aria-labelledby="credentials-directory-title">
        <div className="credentials-section-heading" dir={en ? 'ltr' : 'rtl'}>
          <div>
            <span className="eyebrow">{en ? 'PROFESSIONAL DEVELOPMENT · 2026' : 'التطوير المهني · 2026'}</span>
            <h2 id="credentials-directory-title">{en ? 'All Certificates & Workshops' : 'جميع الشهادات والورش'}</h2>
          </div>
          <span className="credentials-count">{en ? `${allCredentials.length} RECORDS` : `${allCredentials.length} اعتمادًا`}</span>
        </div>
        <CredentialsDirectory locale={locale} />
      </section>
      <p className="disclaimer">
        {en
          ? 'Credential details are presented according to the available issuer and badge records. Verification links open the issuing platform where available.'
          : 'تُعرض تفاصيل كل اعتماد وفق بيانات الجهة المانحة وسجل الشارة المتاح. تفتح روابط التحقق منصة الجهة المانحة عند توفرها.'}
      </p>
    </main>
  );
}
