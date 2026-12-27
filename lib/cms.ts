import "server-only";
import { neon } from "@neondatabase/serverless";
import type { Project, ProjectCategory } from "../data/projects";
import type { CredentialRecord, CredentialCategory } from "../data/credentials";
import type { ResearchProposal } from "../data/research-proposals";

export type CmsLocale = "ar" | "en";
export type CmsContentType =
  | "profile" | "education" | "experience" | "project" | "product"
  | "credential" | "skill" | "research" | "lab" | "contribution"
  | "publication" | "organization" | "award" | "achievement";

export type CmsRecord = {
  id: string;
  type: CmsContentType;
  slug: string;
  title: string;
  summary: string | null;
  body: Record<string, unknown>;
  payload: Record<string, unknown>;
  featured: boolean;
  sortOrder: number;
  updatedAt: string | Date;
  publishedAt: string | Date | null;
};

export type CmsCollection = {
  records: CmsRecord[];
  archivedSlugs: string[];
};

const connectionString = () => process.env.DIPEP_CMS_DATABASE_URL;

export async function getCmsCollection(
  type: CmsContentType,
  locale: CmsLocale
): Promise<CmsCollection> {
  const url = connectionString();
  if (!url) return { records: [], archivedSlugs: [] };

  try {
    const sql = neon(url);
    const [rows, archived] = await Promise.all([
      sql`
        SELECT
          i.id::text AS id,
          i.content_type AS type,
          i.slug,
          t.title,
          t.summary,
          t.body,
          i.payload,
          i.featured,
          i.sort_order AS "sortOrder",
          i.updated_at AS "updatedAt",
          i.published_at AS "publishedAt"
        FROM public.content_items AS i
        INNER JOIN public.content_translations AS t
          ON t.content_id = i.id
        WHERE i.content_type = ${type}
          AND i.status = 'published'
          AND i.visibility = 'public'
          AND t.locale = ${locale}
          AND t.translation_status = 'complete'
        ORDER BY i.featured DESC, i.sort_order ASC, i.updated_at DESC
        LIMIT 100
      `,
      sql`
        SELECT slug
        FROM public.content_items
        WHERE content_type = ${type}
          AND visibility = 'public'
          AND status = 'archived'
      `
    ]);
    const payloadKeys: Record<string, string[]> = {
      project: ["category","stack","statusAr","statusEn","contribution","contributionEn","labelAr","labelEn","repository","stage","lifecycleLabelAr","lifecycleLabelEn","updatedAt","imagePath","disclosureScope"],
      credential: ["kind","category","issuerAr","issuerEn","programAr","programEn","dateAr","dateEn","skills","competencies","badgeId","verifyUrl","documentUrl","imagePath","credentialCode"],
      skill: ["domainId","domainTitleAr","domainTitleEn","level","levelAr","levelEn","domainOrder","skillOrder"],
      lab: ["category","categoryEn","status","environment","tools","objectives","workflow","safety","outputs","icon","statusEn"],
      research: ["categoryAr","categoryEn","status","statusAr","statusEn","tone","tags"],
      profile: ["roleAr","roleEn","locationAr","locationEn","programAr","programEn","academicLevel","programStartYear","programEndYear","orcid","tagline"],
      education: ["institutionAr","institutionEn","degreeAr","degreeEn","programAr","programEn","startYear","endYear","currentLevel","status"],
      experience: ["organizationAr","organizationEn","roleAr","roleEn","groupAr","groupEn","link"]
    };
    const bodyKeys: Record<string, string[]> = {
      project: ["label","status","contribution"],
      credential: ["description","issuer","program","date"],
      skill: ["level","domain"],
      lab: ["goal","environment","tools","objectives","workflow","safety","outputs","category"],
      research: ["category","question","method","outcome","tags"],
      profile: ["overview","journey","focusAreas","workHighlights","leadership","principles","longTermDirection"],
      education: ["description","foundation","current"],
      experience: ["description","additional"]
    };
    const pick = (value: unknown, keys: string[]) => {
      if (!value || typeof value !== "object" || Array.isArray(value)) return {};
      const source = value as Record<string, unknown>;
      return Object.fromEntries(keys.filter((key) => Object.prototype.hasOwnProperty.call(source, key)).map((key) => [key, source[key]]));
    };
    const records = (rows as unknown as CmsRecord[]).map((record) => ({
      ...record,
      payload: pick(record.payload, payloadKeys[record.type] ?? []),
      body: pick(record.body, record.type === "project" && record.slug === "aegis-titan"
        ? ["label","status","contribution"]
        : bodyKeys[record.type] ?? [])
    }));
    return {
      records,
      archivedSlugs: archived.map((row) => String(row.slug))
    };
  } catch (error) {
    console.error("[dipep-cms] read failed", {
      type,
      locale,
      error: error instanceof Error ? error.message : "unknown"
    });
    return { records: [], archivedSlugs: [] };
  }
}

export async function getCmsRecord(
  type: CmsContentType,
  slug: string,
  locale: CmsLocale
): Promise<CmsRecord | null> {
  const collection = await getCmsCollection(type, locale);
  return collection.records.find((record) => record.slug === slug) ?? null;
}

export function mergeCmsBySlug<T extends { slug: string }>(
  current: T[],
  collection: CmsCollection,
  mapRecord: (record: CmsRecord, previous?: T) => T
): T[] {
  const records = new Map(current.map((item) => [item.slug, item]));
  for (const record of collection.records) {
    records.set(record.slug, mapRecord(record, records.get(record.slug)));
  }
  for (const slug of collection.archivedSlugs) records.delete(slug);
  return [...records.values()];
}

export function cmsObject(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
}

export function cmsString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

export function cmsHttpUrl(value: unknown, fallback?: string): string | undefined {
  if (typeof value !== "string" || !value.trim()) return fallback;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : fallback;
  } catch {
    return fallback;
  }
}

export function cmsStringArray(value: unknown, fallback: string[] = []): string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string")
    ? value
    : fallback;
}

export function toCmsProject(
  record: CmsRecord,
  previous: Project | undefined,
  locale: CmsLocale
): Project & { cmsManaged?: boolean } {
  const payload = cmsObject(record.payload);
  const body = cmsObject(record.body);
  const categories: ProjectCategory[] = ["cyber-defense", "software", "academic"];
  const category = categories.includes(payload.category as ProjectCategory)
    ? payload.category as ProjectCategory
    : previous?.category ?? "academic";
  const stage = ["starting", "in-progress", "completed"].includes(String(payload.stage))
    ? payload.stage as Project["stage"]
    : previous?.stage;
  const labelFallback = cmsString(payload[locale === "en" ? "labelEn" : "labelAr"], previous?.label ?? "");
  const statusFallback = cmsString(payload[locale === "en" ? "statusEn" : "statusAr"], previous?.status ?? "");
  const contributionFallback = cmsString(payload[locale === "en" ? "contributionEn" : "contribution"], previous?.contribution ?? "");
  const updatedAt = record.updatedAt instanceof Date ? record.updatedAt.toISOString() : String(record.updatedAt);
  return {
    ...(previous ?? { slug: record.slug, name: record.title, category, label: "", summary: "", stack: [], status: "", contribution: "" }),
    slug: record.slug,
    name: record.title,
    category,
    label: cmsString(body.label, labelFallback),
    summary: record.summary ?? previous?.summary ?? "",
    stack: cmsStringArray(payload.stack, previous?.stack ?? []),
    status: cmsString(body.status, statusFallback),
    contribution: cmsString(body.contribution, contributionFallback),
    repository: cmsHttpUrl(payload.repository, previous?.repository),
    featured: record.featured,
    ...(stage ? { stage } : {}),
    updatedAt,
    cmsManaged: true
  };
}

export function toCmsCredential(
  record: CmsRecord,
  previous: CredentialRecord | undefined,
  locale: CmsLocale
): CredentialRecord {
  const payload = cmsObject(record.payload);
  const body = cmsObject(record.body);
  const categoryValues: CredentialCategory[] = ["cybersecurity","networking","programming","ai","digital","entrepreneurship"];
  const category = categoryValues.includes(payload.category as CredentialCategory)
    ? payload.category as CredentialCategory
    : previous?.category ?? "digital";
  const kind = payload.kind === "workshop" ? "workshop" : payload.kind === "professional" ? "professional" : previous?.kind ?? "professional";
  const imagePath = cmsString(payload.imagePath, previous?.image ?? "");
  const image = imagePath.startsWith("/") && !imagePath.startsWith("//") ? imagePath : previous?.image ?? "";
  const title = record.title;
  const summary = record.summary ?? "";
  const description = cmsString(body.description, summary);
  const issuer = cmsString(body.issuer, cmsString(payload[locale === "en" ? "issuerEn" : "issuerAr"]));
  const program = cmsString(body.program, cmsString(payload[locale === "en" ? "programEn" : "programAr"]));
  const date = cmsString(body.date, cmsString(payload[locale === "en" ? "dateEn" : "dateAr"]));
  const competencies = Array.isArray(payload.competencies)
    ? payload.competencies.filter((item): item is NonNullable<CredentialRecord["competencies"]>[number] => {
        if (!item || typeof item !== "object") return false;
        const value = item as Record<string, unknown>;
        return ["titleEn","titleAr","descriptionEn","descriptionAr"].every(key => typeof value[key] === "string");
      })
    : previous?.competencies;
  return {
    ...(previous ?? {
      slug: record.slug, kind, category, titleEn: "", titleAr: "",
      issuerEn: "", issuerAr: "", programEn: "", programAr: "",
      dateEn: "", dateAr: "", summaryEn: "", summaryAr: "",
      descriptionEn: "", descriptionAr: "", image
    }),
    slug: record.slug,
    kind,
    category,
    ...(locale === "en"
      ? { titleEn: title, summaryEn: summary, descriptionEn: description, issuerEn: issuer, programEn: program, dateEn: date }
      : { titleAr: title, summaryAr: summary, descriptionAr: description, issuerAr: issuer, programAr: program, dateAr: date }),
    image,
    skills: cmsStringArray(payload.skills, previous?.skills ?? []),
    ...(competencies ? { competencies } : {}),
    ...(typeof payload.badgeId === "string" ? { badgeId: payload.badgeId } : {}),
    ...(cmsHttpUrl(payload.verifyUrl) ? { verifyUrl: cmsHttpUrl(payload.verifyUrl) } : {}),
    ...(cmsHttpUrl(payload.documentUrl) ? { documentUrl: cmsHttpUrl(payload.documentUrl) } : {}),
    ...(typeof payload.credentialCode === "string" ? { credentialCode: payload.credentialCode } : {})
  };
}

export function toCmsLab(
  record: CmsRecord,
  previous: import("../data/labs-directory").LabRecord | undefined,
  locale: CmsLocale
): import("../data/labs-directory").LabRecord & { cmsManaged?: boolean } {
  const payload = cmsObject(record.payload);
  const body = cmsObject(record.body);
  const category = cmsString(
    body.category,
    cmsString(locale === "en" ? payload.categoryEn : payload.category, previous?.category ?? "")
  );
  const tools = cmsStringArray(body.tools ?? payload.tools, previous?.tools ?? []);
  const objectives = cmsStringArray(body.objectives ?? payload.objectives, previous?.objectives ?? []);
  const workflow = cmsStringArray(body.workflow ?? payload.workflow, previous?.workflow ?? []);
  const outputs = cmsStringArray(body.outputs ?? payload.outputs, previous?.outputs ?? []);
  return {
    ...(previous ?? { id: record.slug, name: record.title, en: record.title, category, status: "", summary: "", goal: "", environment: "", tools: [], objectives: [], workflow: [], safety: "", outputs: [], icon: "FlaskConical" }),
    id: record.slug,
    name: record.title,
    en: record.title,
    category,
    status: cmsString(locale === "en" ? payload.statusEn : payload.status, previous?.status ?? ""),
    summary: record.summary ?? previous?.summary ?? "",
    goal: cmsString(body.goal, previous?.goal ?? ""),
    environment: cmsString(body.environment, cmsString(payload.environment, previous?.environment ?? "")),
    tools,
    objectives,
    workflow,
    safety: cmsString(body.safety, cmsString(payload.safety, previous?.safety ?? "")),
    outputs,
    icon: cmsString(payload.icon, previous?.icon ?? "FlaskConical"),
    cmsManaged: true
  };
}

export function toCmsResearch(
  record: CmsRecord,
  previous: ResearchProposal | undefined,
  locale: CmsLocale
): ResearchProposal {
  const payload = cmsObject(record.payload);
  const body = cmsObject(record.body);
  const id = record.slug.replace(/^research-/, "");
  const toneValue = cmsString(payload.tone, previous?.tone ?? "active");
  const tone = ["approved","preparing","active"].includes(toneValue) ? toneValue : "active";
  const category = cmsString(
    locale === "en" ? payload.categoryEn : payload.categoryAr,
    cmsString(body.category, previous?.category ?? "")
  );
  return {
    id,
    category,
    en: cmsString(payload.categoryEn, previous?.en ?? ""),
    title: record.title,
    status: cmsString(payload[locale === "en" ? "statusEn" : "statusAr"], previous?.status ?? ""),
    tone,
    summary: record.summary ?? previous?.summary ?? "",
    question: cmsString(body.question, previous?.question ?? ""),
    method: cmsString(body.method, previous?.method ?? ""),
    outcome: cmsString(body.outcome, previous?.outcome ?? ""),
    tags: cmsStringArray(body.tags ?? payload.tags, previous?.tags ?? [])
  };
}
