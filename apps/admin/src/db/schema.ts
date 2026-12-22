import { sql } from "drizzle-orm";
import {
  bigint, boolean, char, check, index, integer, jsonb, pgTable, primaryKey,
  text, timestamp, unique, uniqueIndex, uuid
} from "drizzle-orm/pg-core";

const createdAt = () => timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow();
const updatedAt = () => timestamp("updated_at", { withTimezone: true, mode: "date" }).notNull().defaultNow();

export const contentItems = pgTable("content_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  contentType: text("content_type").notNull(), slug: text("slug").notNull(),
  ownershipBasis: text("ownership_basis").notNull(), visibility: text("visibility").notNull().default("owner_private"),
  status: text("status").notNull().default("draft"), featured: boolean("featured").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
  payload: jsonb("payload").$type<Record<string, unknown>>().notNull().default({}),
  payloadVersion: integer("payload_version").notNull().default(1), sourceReference: text("source_reference"),
  createdAt: createdAt(), updatedAt: updatedAt(),
  publishedAt: timestamp("published_at", { withTimezone: true, mode: "date" }),
  archivedAt: timestamp("archived_at", { withTimezone: true, mode: "date" }),
  version: integer("version").notNull().default(1),
  lastOperationId: uuid("last_operation_id")
}, (t) => ({
  typeSlug: unique("content_items_type_slug_unique").on(t.contentType, t.slug),
  typeStatusOrder: index("content_items_type_status_order_idx").on(t.contentType, t.status, t.sortOrder, t.updatedAt),
  publication: index("content_items_publication_idx").on(t.visibility, t.status, t.publishedAt)
}));

export const contentTranslations = pgTable("content_translations", {
  id: uuid("id").defaultRandom().primaryKey(),
  contentId: uuid("content_id").notNull().references(() => contentItems.id, { onDelete: "cascade" }),
  locale: text("locale").notNull(), title: text("title").notNull(), summary: text("summary"),
  body: jsonb("body").$type<Record<string, unknown>>().notNull().default({}),
  seoTitle: text("seo_title"), seoDescription: text("seo_description"),
  translationStatus: text("translation_status").notNull().default("draft"),
  createdAt: createdAt(), updatedAt: updatedAt()
}, (t) => ({
  contentLocale: unique("content_translations_content_id_locale_key").on(t.contentId, t.locale),
  localeTitle: index("content_translations_locale_title_idx").on(t.locale, t.title)
}));

export const contentRelations = pgTable("content_relations", {
  sourceContentId: uuid("source_content_id").notNull().references(() => contentItems.id, { onDelete: "cascade" }),
  targetContentId: uuid("target_content_id").notNull().references(() => contentItems.id, { onDelete: "restrict" }),
  relationType: text("relation_type").notNull(), sortOrder: integer("sort_order").notNull().default(0),
  createdAt: createdAt()
}, (t) => ({
  pk: primaryKey({ columns: [t.sourceContentId, t.targetContentId, t.relationType] }),
  target: index("content_relations_target_idx").on(t.targetContentId, t.relationType)
}));

export const mediaAssets = pgTable("media_assets", {
  id: uuid("id").defaultRandom().primaryKey(), storageProvider: text("storage_provider").notNull(),
  storageKey: text("storage_key").notNull(), originalFilename: text("original_filename").notNull(),
  detectedMimeType: text("detected_mime_type").notNull(), byteSize: bigint("byte_size", { mode: "number" }).notNull(),
  checksumSha256: char("checksum_sha256", { length: 64 }),
  visibility: text("visibility").notNull().default("owner_private"), status: text("status").notNull().default("pending"),
  metadata: jsonb("metadata").$type<Record<string, unknown>>().notNull().default({}),
  uploadedByAuthUserId: text("uploaded_by_auth_user_id"), createdAt: createdAt(), updatedAt: updatedAt(),
  deletedAt: timestamp("deleted_at", { withTimezone: true, mode: "date" })
}, (t) => ({
  providerKey: unique("media_assets_storage_provider_storage_key_key").on(t.storageProvider, t.storageKey),
  visibilityStatus: index("media_assets_visibility_status_idx").on(t.visibility, t.status, t.createdAt)
}));

export const mediaTranslations = pgTable("media_translations", {
  mediaId: uuid("media_id").notNull().references(() => mediaAssets.id, { onDelete: "cascade" }),
  locale: text("locale").notNull(), altText: text("alt_text").notNull(), caption: text("caption")
}, (t) => ({ pk: primaryKey({ columns: [t.mediaId, t.locale] }) }));

export const contentMedia = pgTable("content_media", {
  contentId: uuid("content_id").notNull().references(() => contentItems.id, { onDelete: "cascade" }),
  mediaId: uuid("media_id").notNull().references(() => mediaAssets.id, { onDelete: "restrict" }),
  mediaRole: text("media_role").notNull(), sortOrder: integer("sort_order").notNull().default(0), createdAt: createdAt()
}, (t) => ({
  pk: primaryKey({ columns: [t.contentId, t.mediaId, t.mediaRole] }),
  media: index("content_media_media_idx").on(t.mediaId)
}));

export const taxonomyTerms = pgTable("taxonomy_terms", {
  id: uuid("id").defaultRandom().primaryKey(), taxonomy: text("taxonomy").notNull(),
  slug: text("slug").notNull(), labelAr: text("label_ar").notNull(), labelEn: text("label_en").notNull(),
  createdAt: createdAt()
}, (t) => ({ taxonomySlug: unique("taxonomy_terms_taxonomy_slug_key").on(t.taxonomy, t.slug) }));

export const contentTerms = pgTable("content_terms", {
  contentId: uuid("content_id").notNull().references(() => contentItems.id, { onDelete: "cascade" }),
  termId: uuid("term_id").notNull().references(() => taxonomyTerms.id, { onDelete: "restrict" })
}, (t) => ({ pk: primaryKey({ columns: [t.contentId, t.termId] }) }));

export const contentRevisions = pgTable("content_revisions", {
  id: uuid("id").defaultRandom().primaryKey(),
  contentId: uuid("content_id").notNull().references(() => contentItems.id, { onDelete: "restrict" }),
  version: integer("version").notNull(), snapshot: jsonb("snapshot").$type<Record<string, unknown>>().notNull(),
  changedByAuthUserId: text("changed_by_auth_user_id"), changeSummary: text("change_summary"), createdAt: createdAt()
}, (t) => ({
  contentVersion: unique("content_revisions_content_id_version_key").on(t.contentId, t.version),
  contentCreated: index("content_revisions_content_created_idx").on(t.contentId, t.createdAt)
}));

export const adminAccounts = pgTable("admin_accounts", {
  id: uuid("id").defaultRandom().primaryKey(), authUserId: text("auth_user_id").notNull().unique(),
  email: text("email").notNull(), role: text("role").notNull().default("owner"),
  status: text("status").notNull().default("active"), createdAt: createdAt(), updatedAt: updatedAt(),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true, mode: "date" })
}, (t) => ({
  oneOwner: uniqueIndex("admin_accounts_single_active_owner").on(t.role).where(sql`${t.status} = 'active'`),
  emailLower: uniqueIndex("admin_accounts_email_lower_unique").on(sql`lower(${t.email})`)
}));

export const auditEvents = pgTable("audit_events", {
  id: uuid("id").defaultRandom().primaryKey(), actorAuthUserId: text("actor_auth_user_id"),
  action: text("action").notNull(), entityType: text("entity_type"), entityId: uuid("entity_id"),
  outcome: text("outcome").notNull(), requestId: text("request_id"), ipDigest: char("ip_digest", { length: 64 }),
  userAgent: text("user_agent"), metadata: jsonb("metadata").$type<Record<string, unknown>>().notNull().default({}),
  createdAt: createdAt()
}, (t) => ({
  created: index("audit_events_created_idx").on(t.createdAt),
  actorCreated: index("audit_events_actor_created_idx").on(t.actorAuthUserId, t.createdAt)
}));

export const siteSettings = pgTable("site_settings", {
  settingKey: text("setting_key").primaryKey(), settingValue: jsonb("setting_value").$type<unknown>().notNull(),
  visibility: text("visibility").notNull().default("owner_private"), updatedByAuthUserId: text("updated_by_auth_user_id"),
  updatedAt: updatedAt()
});


export const adminLoginAttempts = pgTable("admin_login_attempts", {
  attemptKey: char("attempt_key", { length: 64 }).primaryKey(),
  failedAttempts: integer("failed_attempts").notNull().default(0),
  windowStartedAt: timestamp("window_started_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  lockedUntil: timestamp("locked_until", { withTimezone: true, mode: "date" }),
  updatedAt: updatedAt()
}, (t) => ({
  lockedUntil: index("admin_login_attempts_locked_until_idx").on(t.lockedUntil).where(sql`${t.lockedUntil} IS NOT NULL`),
  failedAttemptsCheck: check("admin_login_attempts_failed_attempts_check", sql`${t.failedAttempts} >= 0`)
}));

export const ownerSetupTokens = pgTable("owner_setup_tokens", {
  id: uuid("id").defaultRandom().primaryKey(),
  tokenHash: char("token_hash", { length: 64 }).notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true, mode: "date" }).notNull(),
  usedAt: timestamp("used_at", { withTimezone: true, mode: "date" }),
  createdAt: createdAt()
}, (t) => ({
  tokenHash: unique("owner_setup_tokens_token_hash_key").on(t.tokenHash),
  singleUnused: uniqueIndex("owner_setup_tokens_single_unused").on(sql`true`).where(sql`${t.usedAt} IS NULL`),
  expiry: index("owner_setup_tokens_expiry_idx").on(t.expiresAt)
}));
