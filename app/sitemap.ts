import type { MetadataRoute } from 'next';
import { projects as staticProjects } from '../data/projects';
import { allCredentials as staticCredentials } from '../data/credentials';
import {getCmsCollection,mergeCmsBySlug,toCmsProject,toCmsCredential} from '../lib/cms';

import {siteUrl} from '../lib/site';
const locales = ['ar', 'en'] as const;

function safeLastModified(value?: string): Date | undefined {
  if (!value) return undefined;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

function languageAlternates(path: string) {
  const suffix = path === '' ? '' : path;
  return {
    ar: `${siteUrl}/ar${suffix}`,
    en: `${siteUrl}/en${suffix}`,
    'x-default': `${siteUrl}/ar${suffix}`,
  };
}

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projectCollection, credentialCollection] = await Promise.all([getCmsCollection('project','ar'),getCmsCollection('credential','ar')]);
  const projects = mergeCmsBySlug(staticProjects,projectCollection,(record,previous)=>record.slug==='aegis-titan'?previous!:toCmsProject(record,previous,'ar'));
  const allCredentials = mergeCmsBySlug(staticCredentials,credentialCollection,(record,previous)=>toCmsCredential(record,previous,'ar'));
  const routes = ['', '/about', '/cv', '/skills', '/projects', '/labs', '/research', '/credentials', '/organizations/edunivora', '/contact'];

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
