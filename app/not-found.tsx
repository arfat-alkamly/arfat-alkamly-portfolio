import Link from 'next/link';
import { cookies } from 'next/headers';
import { ArrowUpLeft, ArrowUpRight, FolderKanban, Home, Mail } from 'lucide-react';

export default async function NotFound() {
  const en = (await cookies()).get('portfolio-locale')?.value === 'en';
  const base = en ? '/en' : '/ar';
  const ArrowIcon = en ? ArrowUpRight : ArrowUpLeft;

  return (
    <main id="main-content" className="ak-notfound" dir={en ? 'ltr' : 'rtl'}>
      <span className="ak-notfound-code">404 / NOT FOUND</span>
      <h1>{en ? 'Page not found' : 'الصفحة غير موجودة'}</h1>
      <p>
        {en
          ? 'The address you requested may be incorrect, outdated, or moved to another section of the portfolio.'
          : 'قد يكون الرابط المطلوب غير صحيح أو قديماً أو تم نقل الصفحة إلى قسم آخر من الملف المهني.'}
      </p>
      <div className="ak-notfound-actions">
        <Link className="ak-notfound-btn is-primary" href={base}>
          <Home size={16} aria-hidden="true" />
          <span>{en ? 'Return Home' : 'العودة إلى الرئيسية'}</span>
        </Link>
        <Link className="ak-notfound-btn" href={`${base}/projects`}>
          <FolderKanban size={16} aria-hidden="true" />
          <span>{en ? 'Browse Projects' : 'تصفّح المشاريع'}</span>
          <ArrowIcon size={14} aria-hidden="true" />
        </Link>
        <Link className="ak-notfound-btn" href={`${base}/contact`}>
          <Mail size={16} aria-hidden="true" />
          <span>{en ? 'Contact' : 'التواصل'}</span>
        </Link>
      </div>
    </main>
  );
}
