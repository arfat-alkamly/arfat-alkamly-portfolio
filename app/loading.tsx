import { cookies } from 'next/headers';

export default async function Loading() {
  const en = (await cookies()).get('portfolio-locale')?.value === 'en';
  const label = en ? 'Loading page...' : 'جاري فتح الصفحة...';

  return (
    <div className="route-loading" role="status" aria-live="polite" aria-label={label}>
      <span className="route-loading-mark" aria-hidden="true" />
      <span className="route-loading-label">{label}</span>
      <span className="route-loading-track" aria-hidden="true">
        <i />
      </span>
    </div>
  );
}
