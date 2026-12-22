import { projects as staticProjects } from "../data/projects.ts";
import type { Project, ProjectCategory, ProjectStage } from "../data/projects";

export type PublicLocale = "ar" | "en";
export type PublicContentRecord = {
  type: string;
  slug: string;
  title: string;
  summary: string | null;
  body: Record<string, unknown>;
  payload: Record<string, unknown>;
  featured: boolean;
  sortOrder: number;
  updatedAt?: string;
  publishedAt?: string;
};

type Fetcher = (input: string | URL | Request, init?: RequestInit) => Promise<Response>;

function isObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function isPublicRecord(value: unknown, expectedType: string): value is PublicContentRecord {
  if (!isObject(value)) return false;
  return value.type === expectedType
    && typeof value.slug === "string"
    && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.slug)
    && typeof value.title === "string"
    && (typeof value.summary === "string" || value.summary === null)
    && isObject(value.body)
    && isObject(value.payload)
    && typeof value.featured === "boolean"
    && typeof value.sortOrder === "number";
}

function normalizeEndpoint(endpoint: string): URL | null {
  try {
    const url = new URL(endpoint);
    const localDevelopment = url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname);
    const trustedVercelHost = url.protocol === "https:" && /^dipep-admin(?:-[a-z0-9-]+)?-arfat-alkamly\.vercel\.app$/.test(url.hostname);
    if ((!localDevelopment && !trustedVercelHost) || url.username || url.password || url.pathname !== "/api/public/content") return null;
    url.search = "";
    url.hash = "";
    return url;
  } catch {
    return null;
  }
}

/**
 * Server-side only: calls the public projection endpoint, never Neon directly.
 * The caller must supply a stable public endpoint; protected Preview URLs are not suitable.
 */
export async function fetchPublishedContent(
  type: string,
  locale: PublicLocale,
  endpoint: string | undefined = process.env.DIPEP_PUBLIC_CONTENT_API_URL,
  fetcher: Fetcher = fetch
): Promise<PublicContentRecord[]> {
  if (!endpoint) return [];
  const url = normalizeEndpoint(endpoint);
  if (!url) return [];
  url.searchParams.set("type", type);
  url.searchParams.set("locale", locale);
  url.searchParams.set("limit", "100");

  try {
    const response = await fetcher(url, {
      headers: { accept: "application/json" },
      cache: "no-store"
    });
    if (!response.ok) return [];
    const result: unknown = await response.json();
    if (!isObject(result) || !Array.isArray(result.records)) return [];
    return result.records.filter((record): record is PublicContentRecord => isPublicRecord(record, type));
  } catch {
    return [];
  }
}

function isCategory(value: unknown): value is ProjectCategory {
  return value === "cyber-defense" || value === "software" || value === "academic";
}

function isStage(value: unknown): value is ProjectStage {
  return value === "starting" || value === "in-progress" || value === "completed";
}

function firstText(...values: unknown[]): string | undefined {
  return values.find((value): value is string => typeof value === "string" && value.trim().length > 0);
}

function projectFromRecord(record: PublicContentRecord, locale: PublicLocale, fallback?: Project): Project | null {
  const payload = record.payload;
  const body = record.body;
  if (payload.category !== undefined && !isCategory(payload.category)) return null;
  const category = isCategory(payload.category) ? payload.category : fallback?.category;
  if (!category || !record.title.trim()) return null;

  const localizedLabel = locale === "ar" ? payload.labelAr : payload.labelEn;
  const localizedStatus = locale === "ar" ? payload.statusAr : payload.statusEn;
  const localizedContribution = locale === "ar" ? payload.contribution : payload.contributionEn;
  const stack = isStringArray(payload.stack) ? payload.stack : fallback?.stack ?? [];

  return {
    ...(fallback ?? {
      slug: record.slug,
      name: record.title,
      category,
      label: "Project",
      summary: record.summary ?? "",
      stack: [],
      status: "Published",
      contribution: ""
    }),
    slug: record.slug,
    name: record.title,
    category,
    label: firstText(body.label, localizedLabel, fallback?.label, record.title) ?? record.title,
    summary: firstText(record.summary, fallback?.summary) ?? "",
    stack,
    status: firstText(body.status, localizedStatus, payload.status, fallback?.status) ?? "Published",
    contribution: firstText(body.contribution, localizedContribution, payload.contribution, fallback?.contribution) ?? "",
    repository: firstText(payload.repository, fallback?.repository),
    featured: record.featured,
    stage: isStage(payload.stage) ? payload.stage : fallback?.stage,
    updatedAt: firstText(record.updatedAt, fallback?.updatedAt)
  };
}

export function mergePublishedProjects(
  baseProjects: Project[],
  records: PublicContentRecord[],
  locale: PublicLocale
): Project[] {
  const bySlug = new Map(records.filter((record) => record.type === "project").map((record) => [record.slug, record]));
  const merged = baseProjects.map((base) => {
    const record = bySlug.get(base.slug);
    if (!record) return base;
    return projectFromRecord(record, locale, base) ?? base;
  });
  const existing = new Set(baseProjects.map((project) => project.slug));
  const additions = records
    .filter((record) => record.type === "project" && !existing.has(record.slug))
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((record) => projectFromRecord(record, locale))
    .filter((project): project is Project => project !== null);
  return [...merged, ...additions];
}

export async function getProjects(locale: PublicLocale): Promise<Project[]> {
  const records = await fetchPublishedContent("project", locale);
  return mergePublishedProjects(staticProjects, records, locale);
}
