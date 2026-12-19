import { z } from "zod";

export const contentTypes = [
  "profile","education","experience","project","product","credential","skill",
  "research","lab","contribution","publication","organization","award","achievement"
] as const;
export type ContentType = typeof contentTypes[number];

const translationSchema = z.object({
  locale: z.enum(["ar","en"]),
  title: z.string().trim().min(1).max(240),
  summary: z.string().max(5000).nullable().optional(),
  body: z.record(z.string(), z.unknown()).default({}),
  seoTitle: z.string().max(240).nullable().optional(),
  seoDescription: z.string().max(500).nullable().optional(),
  translationStatus: z.enum(["draft","review","complete"]).default("draft")
});

const baseWriteObject = z.object({
  contentType: z.enum(contentTypes),
  slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(160),
  ownershipBasis: z.enum(["owner_owned","owner_contribution","external_organization","third_party_reference","platform_operational"]),
  visibility: z.enum(["public","owner_private","sensitive","operational"]).default("owner_private"),
  status: z.enum(["draft","review"]).default("draft"),
  featured: z.boolean().default(false),
  sortOrder: z.number().int().min(-10000).max(10000).default(0),
  payload: z.record(z.string(), z.unknown()).default({}),
  translations: z.array(translationSchema).min(1).max(2),
  changeSummary: z.string().trim().max(500).optional()
}).strict();

function withWriteRefinements<T extends z.ZodTypeAny>(schema: T) {
  return schema.superRefine((rawValue, context) => {
  const value = rawValue as z.output<typeof baseWriteObject>;
  const locales = value.translations.map((item) => item.locale);
  if (new Set(locales).size !== locales.length) {
    context.addIssue({ code: "custom", path: ["translations"], message: "Each locale may appear only once." });
  }
  if (JSON.stringify(value.payload).length > 100000) {
    context.addIssue({ code: "custom", path: ["payload"], message: "Payload exceeds the 100 KB limit." });
  }
  });
}

const payloadValidators: Partial<Record<ContentType, z.ZodType>> = {
  project: z.object({
    category: z.enum(["cyber-defense","software","academic"]),
    stack: z.array(z.string().max(100)).max(100),
    contribution: z.string().min(1).max(12000)
  }).passthrough(),
  credential: z.object({
    kind: z.enum(["professional","workshop"]),
    category: z.string().min(1).max(100)
  }).passthrough(),
  skill: z.object({
    domainId: z.string().min(1).max(100),
    level: z.string().min(1).max(100)
  }).passthrough(),
  lab: z.object({
    category: z.string().min(1).max(160),
    status: z.string().min(1).max(160)
  }).passthrough(),
  research: z.object({
    status: z.string().min(1).max(160),
    question: z.string().min(1).max(12000),
    method: z.string().min(1).max(12000),
    outcome: z.string().min(1).max(12000)
  }).passthrough()
};

export const contentCreateSchema = withWriteRefinements(baseWriteObject);
export const contentUpdateSchema = withWriteRefinements(baseWriteObject.extend({
  expectedVersion: z.number().int().positive()
}));
export const archiveSchema = z.object({
  expectedVersion: z.number().int().positive(),
  changeSummary: z.string().trim().max(500).optional()
}).strict();

export function validateContentPayload(type: ContentType, payload: Record<string, unknown>) {
  return (payloadValidators[type] ?? z.record(z.string(), z.unknown())).safeParse(payload);
}

export const publishSchema = z.object({
  expectedVersion: z.number().int().positive(),
  changeSummary: z.string().trim().max(500).optional()
}).strict();
