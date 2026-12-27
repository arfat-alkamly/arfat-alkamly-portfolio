import type { Metadata, Viewport } from 'next';
import { cookies, headers } from 'next/headers';
import { IBM_Plex_Sans_Arabic, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import '../components/LanguageStyles.css';
import '../components/SiteShell.css';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { localizedAlternates } from '../lib/seo';
import { personJsonLd } from '../lib/structured-data';
import { siteUrl } from '../lib/site';

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await cookies()).get('portfolio-locale')?.value === 'en' ? 'en' : 'ar';
  const en = locale === 'en';
  const title = en ? 'Arfat Alkamli | Cybersecurity & Software' : 'عرفات الكاملي | الأمن السيبراني والتقنية';
  const description = en
    ? 'Cybersecurity and Networks student focused on defensive security, security research, software development and digital forensics.'
    : 'طالب أمن سيبراني وشبكات مهتم بالأمن الدفاعي والبحث الأمني وتطوير البرمجيات والتحليل الجنائي الرقمي.';
  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: en ? '%s | Arfat Alkamli' : '%s | عرفات الكاملي' },
    description,
    applicationName: 'ARFAT ALKAMLI',
    verification: { google: 'R4dOoVwmTRZgFmt1mGRQFFo2hbQhr7QQDucCi_2mU20' },
    keywords: [
      'Arfat Alkamli',
      'عرفات الكاملي',
      'Cybersecurity Yemen',
      'Defensive Security',
      'Security Research',
      'Software Development',
      'DFIR',
    ],
    authors: [{ name: 'Arfat Alkamli', url: siteUrl }],
    alternates: localizedAlternates('/', locale),
    openGraph: {
      type: 'website',
      locale: en ? 'en_US' : 'ar_YE',
      url: `${siteUrl}/${locale}`,
      siteName: 'ARFAT ALKAMLI',
      title,
      description,
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: en ? 'Arfat Alkamli — Cybersecurity & Technology' : 'عرفات الكاملي — الأمن السيبراني والتقنية',
        },
      ],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f6fbfe',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const requestHeaders = await headers();
  const nonce = requestHeaders.get('x-nonce') || undefined;
  const locale = cookieStore.get('portfolio-locale')?.value === 'en' ? 'en' : 'ar';
  const en = locale === 'en';

  return (
    <html
      lang={locale}
      dir={en ? 'ltr' : 'rtl'}
      className={`${ibmPlexArabic.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <a className="skip-link" href="#main-content">
          {en ? 'Skip to main content' : 'تخطّي إلى المحتوى الرئيسي'}
        </a>
        <SiteHeader locale={locale} />
        {children}
        <SiteFooter locale={locale} />
        <script
          nonce={nonce}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd(locale)).replace(/</g, '\\u003c'),
          }}
        />
      </body>
    </html>
  );
}
