import type { MetadataRoute } from 'next';
import { projects } from '../data/projects';
import { allCredentials } from '../data/credentials';

const siteUrl = 'https://arfat-phi.vercel.app';
const locales = ['ar', 'en'] as const;

function languageAlternates(path: string) {
  const suffix = path === '' ? '' : path;
  return {
    ar: `${siteUrl}/ar${suffix}`,
    en: `${siteUrl}/en${suffix}`,
    'x-default': `${siteUrl}/ar${suffix}`,
  };
}

function safeLastModified(value?: string): Date | undefined {
  if (!value) return undefined;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Only canonical, publicly accessible pages belong here. Content collections
  // without individual routes (skills, labs and research) are indexed through
  // their server-rendered directory pages, not fabricated detail URLs.
  const routes = [
    '',
    '/about',
    '/cv',
    '/skills',
    '/projects',
    '/labs',
    '/research',
    '/credentials',
    '/organizations/edunivora',
    '/contact',
  ];

  const staticPages = routes.flatMap((route) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${route}`,
      alternates: { languages: languageAlternates(route) },
      changeFrequency: (route === '' ? 'weekly' : 'monthly') as 'weekly' | 'monthly',
      priority: route === '' ? 1 : route === '/projects' ? 0.9 : 0.7,
    })),
  );

  const projectPages = projects.flatMap((project) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}/projects/${project.slug}`,
      alternates: { languages: languageAlternates(`/projects/${project.slug}`) },
      changeFrequency: 'monthly' as const,
      priority: 0.65,
      ...(safeLastModified(project.updatedAt)
        ? { lastModified: safeLastModified(project.updatedAt) }
        : {}),
    })),
  );

  const credentialPages = allCredentials.flatMap((credential) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}/credentials/${credential.slug}`,
      alternates: { languages: languageAlternates(`/credentials/${credential.slug}`) },
      changeFrequency: 'monthly' as const,
      priority: 0.55,
    })),
  );

  return [...staticPages, ...projectPages, ...credentialPages];
}
