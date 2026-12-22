import type { ContentType } from "./content";

export type Locale = "ar" | "en";
export type WorkspaceId =
  | "overview"
  | "profile"
  | "engineering"
  | "research"
  | "content"
  | "publishing"
  | "activity"
  | "system";

type LocalizedText = Record<Locale, string>;
type WorkspaceDefinition = {
  label: LocalizedText;
  description: LocalizedText;
  contentTypes?: readonly ContentType[];
  statusFilter?: "draft" | "review" | "published" | "archived";
  availability: "available" | "planned";
};

export const supportedContentTypes = [
  "profile", "education", "experience", "project", "product", "credential", "skill",
  "research", "lab", "contribution", "publication", "organization", "award", "achievement"
] as const satisfies readonly ContentType[];

export const workspaces: Record<WorkspaceId, WorkspaceDefinition> = {
  overview: {
    label: { ar: "نظرة عامة", en: "Overview" },
    description: { ar: "ملخص تشغيلي مبني على البيانات المتاحة فعليًا.", en: "An operational summary backed by available live data." },
    availability: "available"
  },
  profile: {
    label: { ar: "الملف والهوية", en: "Profile & Identity" },
    description: { ar: "إدارة الهوية والتعليم والخبرة والمهارات والمؤسسات.", en: "Manage identity, education, experience, skills and organizations." },
    contentTypes: ["profile", "education", "experience", "skill", "organization"],
    availability: "available"
  },
  engineering: {
    label: { ar: "الهندسة والمشاريع", en: "Engineering" },
    description: { ar: "إدارة المشاريع والمختبرات وسجلات العمل الهندسي.", en: "Manage projects, labs and engineering work records." },
    contentTypes: ["project", "product", "lab"],
    availability: "available"
  },
  research: {
    label: { ar: "البحث والاعتمادات", en: "Research & Credentials" },
    description: { ar: "إدارة الأبحاث والشهادات والمساهمات والإنجازات.", en: "Manage research, credentials, contributions and achievements." },
    contentTypes: ["research", "credential", "publication", "contribution", "award", "achievement"],
    availability: "available"
  },
  content: {
    label: { ar: "كل المحتوى", en: "All Content" },
    description: { ar: "سجل موحد لجميع أنواع المحتوى مع المراجعات والإصدارات.", en: "A unified registry for all content types, revisions and versions." },
    contentTypes: supportedContentTypes,
    availability: "available"
  },
  publishing: {
    label: { ar: "مراجعة ونشر", en: "Review & Publishing" },
    description: { ar: "قائمة السجلات المقدمة للمراجعة قبل النشر.", en: "Records submitted for review before publication." },
    contentTypes: supportedContentTypes,
    statusFilter: "review",
    availability: "available"
  },
  activity: {
    label: { ar: "سجل النشاط", en: "Activity Log" },
    description: { ar: "أحداث التدقيق المسجلة من عمليات الإدارة.", en: "Audit events recorded by administration operations." },
    availability: "available"
  },
  system: {
    label: { ar: "عمليات النظام", en: "System Operations" },
    description: { ar: "الصحة والجلسات والإعدادات المحمية — تُفعّل بعد استكمال عقود الأمان.", en: "Health, sessions and protected settings — enabled after security contracts are complete." },
    availability: "planned"
  }
};

export const workspaceGroups = [
  { key: "main", label: { ar: "الرئيسية", en: "Main" }, items: ["overview"] as const },
  { key: "workspaces", label: { ar: "مساحات العمل", en: "Workspaces" }, items: ["profile", "engineering", "research", "content", "publishing"] as const },
  { key: "operations", label: { ar: "التشغيل", en: "Operations" }, items: ["activity", "system"] as const }
] as const;

export function getWorkspace(id: WorkspaceId): WorkspaceDefinition {
  return workspaces[id];
}
