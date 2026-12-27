import type { Metadata } from 'next';
import {siteUrl} from '../../../lib/site';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Script from 'next/script';
import { allCredentials, getCredential } from '../../../data/credentials';
import {getCmsRecord,toCmsCredential,mergeCmsBySlug,getCmsCollection} from '../../../lib/cms';

export const dynamicParams = true;
import {localizedAlternates,localizedOpenGraph} from '../../../lib/seo';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allCredentials.map((credential) => ({ slug: credential.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = (await cookies()).get('portfolio-locale')?.value === 'en' ? 'en' : 'ar';
  const base = getCredential(slug);
  const cms = await getCmsRecord('credential', slug, locale);
  const credential = base ? (cms ? toCmsCredential(cms, base, locale) : base) : (cms ? toCmsCredential(cms, undefined, locale) : null);
  if (!credential) return { title: 'Credential not found' };
  const en = locale === 'en';
  const imageUrl = credential.image ? credential.image.split('/').map(encodeURIComponent).join('/') : '/opengraph-image';
  const description = en ? credential.summaryEn : credential.summaryAr;
  return {
    title: en ? credential.titleEn : credential.titleAr,
    description,
    alternates: localizedAlternates(`/credentials/${slug}`, locale),
    openGraph: {...localizedOpenGraph(en),
      type: 'article',
      title: en ? credential.titleEn : credential.titleAr,
      description,
      url: siteUrl + '/' + locale + '/credentials/' + slug,
      images: [{ url: imageUrl, alt: en ? credential.titleEn : credential.titleAr }],
    },
    twitter: {
      card: 'summary_large_image',
      title: en ? credential.titleEn : credential.titleAr,
      description,
      images: [imageUrl],
    },
  };
}

export default async function CredentialDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const locale = (await cookies()).get('portfolio-locale')?.value === 'en' ? 'en' : 'ar';
  const collection = await getCmsCollection('credential', locale);
  const credentials = mergeCmsBySlug(allCredentials, collection, (record, previous) => toCmsCredential(record, previous, locale));
  const base = getCredential(slug);
  const cms = await getCmsRecord('credential', slug, locale);
  const credential = base ? (cms ? toCmsCredential(cms, base, locale) : base) : (cms ? toCmsCredential(cms, undefined, locale) : null);
  if (!credential) notFound();

  const en = locale === 'en';
  const credentialsHref = `/${locale}/credentials`;
  const index = credentials.findIndex((item) => item.slug === slug);
  const previous = index > 0 ? credentials[index - 1] : undefined;
  const next = index < credentials.length - 1 ? credentials[index + 1] : undefined;
  const title = en ? credential.titleEn : credential.titleAr;
  const issuer = en ? credential.issuerEn : credential.issuerAr;
  const date = en ? credential.dateEn : credential.dateAr;
  const program = en ? credential.programEn : credential.programAr;
  const description = en ? credential.descriptionEn : credential.descriptionAr;
  const credentialImageUrl = credential.image ? credential.image.split('/').map(encodeURIComponent).join('/') : '';

  return (
    <main id="main-content" className="content-page credential-detail-page" dir={en ? 'ltr' : 'rtl'}>
      {credential.badgeId && <Script src="https://cdn.credly.com/assets/utilities/embed.js" strategy="lazyOnload" />}
      <nav className="credential-detail-breadcrumb" aria-label={en ? 'Breadcrumb' : 'مسار التنقل'}>
        <Link href={credentialsHref}>{en ? '← All credentials' : '→ جميع الشهادات'}</Link>
        <span aria-hidden="true">/</span>
        <span>{en ? (credential.kind === 'professional' ? 'Professional credential' : 'Workshop certificate') : (credential.kind === 'professional' ? 'شهادة مهنية' : 'شهادة ورشة')}</span>
      </nav>

      <header className="credential-detail-header">
        <div className="credential-detail-kicker">
          <span>{en ? (credential.kind === 'professional' ? 'PROFESSIONAL CREDENTIAL' : 'SHIRAA 2026 · WORKSHOP') : (credential.kind === 'professional' ? 'اعتماد مهني' : 'شراع 2026 · ورشة')}</span>
          <span className={credential.kind === 'professional' ? 'credential-directory-status is-verified' : 'credential-directory-status is-completed'}>
            {en ? (credential.kind === 'professional' ? 'Verified digital badge' : 'Completed workshop') : (credential.kind === 'professional' ? 'شارة رقمية موثقة' : 'ورشة مكتملة')}
          </span>
        </div>
        <h1>{title}</h1>
        <p>{en ? credential.summaryEn : credential.summaryAr}</p>
        <div className="credential-detail-meta">
          <span><small>{en ? 'ISSUER' : 'الجهة المانحة'}</small><strong>{issuer}</strong></span>
          <span><small>{en ? 'ISSUE DATE' : 'تاريخ الإصدار'}</small><strong>{date}</strong></span>
          <span><small>{en ? 'PROGRAM' : 'البرنامج'}</small><strong>{program}</strong></span>
        </div>
      </header>

      <div className="credential-detail-layout">
        <section className="credential-detail-document" aria-labelledby="credential-document-title">
          <div className="credential-detail-section-heading">
            <div><span>{en ? 'ORIGINAL DOCUMENT' : 'الوثيقة الأصلية'}</span><h2 id="credential-document-title">{en ? 'Certificate preview' : 'معاينة الشهادة'}</h2></div>
            <span>{en ? 'FULL RESOLUTION' : 'جودة الصورة الأصلية'}</span>
          </div>
          {credential.image ? (
            <a className="credential-detail-image-link" href={credentialImageUrl} target="_blank" rel="noopener noreferrer" aria-label={en ? 'Open full-size certificate image in a new tab' : 'فتح صورة الشهادة بالحجم الكامل في نافذة جديدة'}>
              <Image src={credential.image} alt={en ? `Full certificate image for ${title}` : `صورة الشهادة الكاملة: ${title}`} width={1080} height={credential.slug.startsWith('shiraa-') ? 760 : 828} sizes="(max-width: 900px) 100vw, 760px" quality={85} priority />
              <span>{en ? 'Open full-size image ↗' : 'فتح الصورة بالحجم الكامل ↗'}</span>
            </a>
          ) : <div className="credential-detail-image-link credential-detail-image-placeholder">{en ? 'Certificate image not attached yet' : 'لم تُرفق صورة الشهادة بعد'}</div>}
          <div className="credential-detail-document-actions">
            {credential.documentUrl && <a href={credential.documentUrl} target="_blank" rel="noopener noreferrer">{en ? 'Open original PDF ↗' : 'فتح ملف PDF الأصلي ↗'}</a>}
            {credential.verifyUrl && <a href={credential.verifyUrl} target="_blank" rel="noopener noreferrer">{en ? 'Verify credential on Credly ↗' : 'التحقق من الشهادة عبر Credly ↗'}</a>}
          </div>
        </section>

        <aside className="credential-detail-side">
          <section className="credential-detail-panel" aria-labelledby="credential-description-title">
            <span className="credential-detail-panel-kicker">{en ? 'OVERVIEW' : 'نبذة'}</span>
            <h2 id="credential-description-title">{en ? 'About this credential' : 'عن الشهادة'}</h2>
            <p>{description}</p>
            <dl className="credential-detail-facts">
              {credential.badgeId && <div><dt>{en ? 'Badge ID' : 'معرّف الشارة'}</dt><dd><code>{credential.badgeId}</code></dd></div>}
              {credential.credentialCode && <div><dt>{en ? 'Certificate code' : 'رمز الشهادة'}</dt><dd><code>{credential.credentialCode}</code></dd></div>}
            </dl>
          </section>

          {credential.competencies && credential.competencies.length > 0 && (
            <section className="credential-detail-panel" aria-labelledby="credential-competencies-title">
              <span className="credential-detail-panel-kicker">{en ? 'DEMONSTRATED COMPETENCIES' : 'الكفاءات التي تغطيها الشهادة'}</span>
              <h2 id="credential-competencies-title">{en ? 'Competency areas' : 'مجالات الكفاءة'}</h2>
              <div className="credential-detail-competencies">
                {credential.competencies.map((item) => (
                  <article className="credential-detail-competency" key={item.titleEn}>
                    <h3>{en ? item.titleEn : item.titleAr}</h3>
                    <p>{en ? item.descriptionEn : item.descriptionAr}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {credential.skills && credential.skills.length > 0 && (
            <section className="credential-detail-panel" aria-labelledby="credential-skills-title">
              <span className="credential-detail-panel-kicker">{en ? 'SKILLS LIST' : 'المهارات المكتسبة'}</span>
              <h2 id="credential-skills-title">{en ? 'Skills covered' : 'المهارات المرتبطة بالشهادة'}</h2>
              <div className="credential-detail-skills">
                {credential.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </section>
          )}

          {credential.badgeId && (
            <section className="credential-detail-panel credential-detail-verification" aria-labelledby="credential-verification-title">
              <span className="credential-detail-panel-kicker">CREDLY · DIGITAL BADGE</span>
              <h2 id="credential-verification-title">{en ? 'Digital verification' : 'التحقق الرقمي'}</h2>
              <div className="credential-detail-credly" aria-hidden="true">
                <div data-iframe-width="150" data-iframe-height="170" data-share-badge-id={credential.badgeId} data-share-badge-host="https://www.credly.com" />
              </div>
              <a className="credential-detail-primary-action" href={credential.verifyUrl} target="_blank" rel="noopener noreferrer">{en ? 'Open verified Credly record ↗' : 'فتح سجل الاعتماد الموثق على Credly ↗'}</a>
            </section>
          )}

          {credential.credentialCode && (
            <section className="credential-detail-panel credential-detail-verification" aria-labelledby="workshop-verification-title">
              <span className="credential-detail-panel-kicker">{en ? 'CERTIFICATE IDENTIFIER' : 'معرّف الشهادة'}</span>
              <h2 id="workshop-verification-title">{en ? 'Certificate details' : 'بيانات الشهادة'}</h2>
              <p>{en ? 'The original certificate image contains the issuing details and QR code. Open the full-size image to inspect and scan it.' : 'تتضمن صورة الشهادة الأصلية بيانات الإصدار ورمز QR. افتح الصورة بالحجم الكامل لمشاهدة الرمز ومسحه.'}</p>
              <a className="credential-detail-primary-action" href={credentialImageUrl} target="_blank" rel="noopener noreferrer">{en ? 'View QR code on original certificate ↗' : 'عرض رمز QR في الشهادة الأصلية ↗'}</a>
            </section>
          )}
        </aside>
      </div>

      <nav className="credential-detail-pagination" aria-label={en ? 'Browse credentials' : 'تصفح الشهادات'}>
        {previous ? (
          <Link href={`${credentialsHref}/${previous.slug}`} rel="prev">
            <small>{en ? 'PREVIOUS' : 'السابق'}</small>
            <strong>{en ? previous.titleEn : previous.titleAr}</strong>
          </Link>
        ) : <span />}
        {next ? (
          <Link href={`${credentialsHref}/${next.slug}`} rel="next">
            <small>{en ? 'NEXT' : 'التالي'}</small>
            <strong>{en ? next.titleEn : next.titleAr}</strong>
          </Link>
        ) : <span />}
      </nav>
      <div className="credential-detail-back"><Link href={credentialsHref}>{en ? 'Back to the credential center' : 'العودة إلى مركز الشهادات'}</Link></div>
    </main>
  );
}
