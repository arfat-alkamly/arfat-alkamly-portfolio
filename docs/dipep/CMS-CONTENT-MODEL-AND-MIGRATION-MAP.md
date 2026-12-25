# DIPEP — CMS Content Model & Migration Map (Draft)

**Status:** Engineering draft for the future Admin & CMS phase; not approved for implementation.  
**Scope:** Reconcile the current public-site source structures and define a provider-neutral target model without changing runtime behavior.  
**Branch:** `integration/dipep-public-site-2026-12`  
**Database/CMS writes:** None. No database has been provisioned or modified.

## 1. Why this document exists

The public site must remain the factual source of truth while it is completed. The future Admin & CMS should manage the same content entities rather than introduce a parallel set of speculative fields and screens.

This map records what exists now, what is still split across UI components, and what the next phase must derive from the accepted public site. It is not a final SQL schema, ORM model, API specification, or authorization to build the admin.

## 2. Current source map — observed on the integration branch

| Content family | Current authoritative source(s) | Current consumers / notes | CMS preparation status |
|---|---|---|---|
| Projects | `data/projects.ts`; Arabic detail copy in `app/projects/[slug]/page.tsx`; English detail copy in `app/projects/[slug]/ProjectDetailEnglish.tsx` | Nine stable project slugs; common project identity/summary/stack/status plus locale-specific detail maps. CV also selects four project slugs and carries CV-specific role summaries in `app/cv/page.tsx`. | Identity data centralized; locale detail copy and CV presentation still split. Do not flatten until owner-reviewed. |
| Credentials | `data/credentials.ts` | Typed bilingual records used by credential center, directory/detail views, CV professional credential list and structured data. Current reviewed inventory: 17 records (9 professional badges, 8 workshop records). | Strongest existing bilingual record model; preserve badge IDs, workshop codes, issuer, dates, verification/document URLs, image references and competency detail. |
| Skills directory | `data/skills-directory.ts` | Arabic and English skill-domain datasets consumed by both Skills explorers. 44 entries per locale across seven matching domain IDs. | Shared bilingual source exists. Skill level vocabulary is controlled separately by locale; do not reinterpret levels as numeric proficiency. |
| CV skill summary | `app/cv/page.tsx` | Three curated CV skill groups are intentionally separate from the interactive Skills directory. | Separate presentation/selection model; do not auto-copy all directory skills into the CV. |
| Labs | Arabic/base records in `data/labs-directory.ts`; English labels and detailed translations in `data/labs-directory.en.ts` | Active Labs route imports the Arabic/base `labs` and `labFilters`; both locale explorers consume the corresponding English map when needed. Current directory has 17 lab IDs. | Shared stable IDs; English locale detail is separate. Preserve safety boundary, tools, workflow, expected outputs and status. |
| Legacy labs | `data/labs.ts` | No active consumer was identified in the inspected route/component imports. It remains legacy and must not be merged or deleted by assumption. | Exclude from migration until a full reference scan and owner decision confirm disposition. |
| Research proposals | `data/research-proposals.ts` | `researchPrograms` and `researchProgramsEnglish` are consumed by Arabic/English research views and localized structured data. Thirteen matched proposal IDs are present in each locale. | Shared file, paired locale arrays; preserve proposal status and explicit distinction from published research/results. |
| Organization — EduNivora | `app/organizations/edunivora/page.tsx` plus route-local styling/assets | Bilingual organization profile and repository visibility details are currently route-local. | Extract only after owner review of organization identity, ownership wording, product/repository visibility and factual claims. |
| Profile / About | `app/about/**`, locale-specific page components and supporting styles | Narrative sections, education, focus areas, leadership and professional direction are embedded in page components. | Requires claim-level source/provenance mapping before normalization. |
| Home | `app/page.tsx`, `app/HomePageEnglish.tsx` and supporting components | Locale-specific page composition and some counts/claims; avoid assuming every visual metric is a separate database entity. | Requires claim-level provenance and metric ownership review. |
| CV | `app/cv/page.tsx` and `app/cv/cv.module.css` | Curated summary, three skill groups, selected projects, CV role summaries, education, coursework and leadership. | Treat as a curated publication view assembled from approved facts; some CV-specific editorial copy remains local. |

### Legacy-source warning

- `data/skills-directory.ts` is the active bilingual Skills explorer source (44 entries per locale across seven domains). The CV defines 32 curated entries in three inline groups in `app/cv/page.tsx`. `data/skills.ts` is an 81-entry legacy catalogue with no code import consumer found in the 2026-12-25 repository-wide source scan.
- `data/labs-directory.ts` is the active Arabic/base Labs source, with English locale details in `data/labs-directory.en.ts`. `data/labs.ts` contains five legacy records and no code import consumer was found in the 2026-12-25 repository-wide source scan.
- Neither legacy file is an active source according to the current tracked source import scan. Keep both unchanged until owner disposition and review of their unique historical content; the scan does not authorize deletion or migration.

## 3. Application-owned target content model (conceptual, not SQL)

The target model should separate stable identity, immutable content revisions, localized payloads, media, provenance and audit history. A future provider adapter must map to this application-owned contract rather than leak provider-specific records into public components.

### 3.1 Content identity

A stable content identity should contain:

- `id`: immutable application-owned identifier (UUID/ULID).
- `type`: controlled family: `project`, `credential`, `skill-domain`, `lab`, `research-proposal`, `organization`, `profile-section`.
- `slug`: stable public route key where the family has a public detail route.
- `visibility`: `public` or `internal`.
- `createdAt`, `updatedAt`: server-managed timestamps.
- A pointer to the currently published revision; draft work must never replace the public revision until an authorized publish operation succeeds.

### 3.2 Revision and localization

A revision should be immutable after publication and include:

- `revisionId`, `contentId`, monotonic `revisionNumber`.
- Lifecycle state: `DRAFT`, `REVIEW`, `PUBLISHED`, `ARCHIVED`.
- `schemaVersion` for payload evolution.
- `createdBy`, `reviewedBy`, `publishedBy` and corresponding timestamps.
- Locale payloads explicitly keyed by `ar` and `en`; required public fields must be complete in both locales before a bilingual publish.
- A content checksum and a reference to the prior revision for audit/rollback.

A publish operation should atomically promote one validated revision. The previous published revision remains recoverable. Draft and review revisions must not be served by public readers, public sitemap generation, JSON-LD, or public cache paths.

### 3.3 Typed family payloads

The final family schemas must be derived from the accepted public source and include at least:

| Family | Fields to preserve / normalize |
|---|---|
| Project | stable slug, category, display name, localized label/summary/overview/purpose/architecture/contribution, stack, stage/status, repository/demo links, featured flag, updated date, provenance/evidence references, confidentiality/visibility |
| Credential | slug, kind, category, bilingual title/issuer/program/date/summary/description, competencies and skills, badge ID or certificate code, verification/document URLs, image/asset reference, issuer attribution |
| Skill domain | stable domain ID, localized title/description, icon key, ordered skill entries, skill name, locale-specific qualitative level, note, optional evidence links |
| Lab | stable lab ID, localized title/category/summary/goal/environment, tools, objectives, workflow, safety boundary, expected outputs, status and icon key |
| Research proposal | stable proposal ID, localized category/title/status/summary/question/method/expected outcome/tags, explicit proposal-vs-publication state, references and evidence when available |
| Organization | stable organization ID, approved identity/description/roles, member/founder wording only as approved, product records, repository visibility and URLs, assets and provenance |
| Profile section | stable section key, localized narrative, education facts, role/leadership facts, approved public visibility and claim-level provenance |

No numeric proficiency scale, project completion claim, organization metric, research result, legal status or credential equivalency may be inferred during migration.

## 4. Supporting records and security boundaries

The future model will likely require separate supporting records for:

- **Assets:** stable asset ID, storage key, MIME type, byte size, dimensions, checksum, localized alt text, attribution/licence, visibility, and revision association. Never persist a temporary upload URL as the only asset reference.
- **Provenance:** claim/content reference, source type, source URL or evidence ID, verification date, owner approval state, and permitted public wording. Sensitive/private evidence must remain internal.
- **Audit events:** actor, action, content/revision ID, timestamp and minimal redacted metadata. Do not copy raw personal data into audit logs without a documented need and retention rule.
- **Editorial roles:** explicit server-enforced permissions for author, reviewer, publisher and administrator. UI visibility is not authorization.
- **Publication events:** validated revision, locale completeness, cache invalidation outcome and rollback reference.

No public self-registration. No draft/review/internal record may be included in public queries or exports. Admin authentication, session security, authorization, CSRF protections, rate limits and audit policy must be designed before write APIs.

## 5. Public reader and adapter boundary

Public page components must consume application-owned typed content contracts. They must not import a CMS vendor SDK or query the database directly.

Target read flow:

1. Public route requests a published content record by family, stable slug and locale.
2. An application-owned reader resolves only the published revision and required locale payload.
3. Schema validation and visibility filtering happen server-side at the adapter boundary.
4. The route renders the same stable public URL and derives metadata, sitemap and JSON-LD from the same published record.
5. A provider-neutral export remains available independently of the selected database/CMS.

During migration, the existing TypeScript sources remain the fallback and comparison baseline. No live dual-write is permitted. A staged shadow-read comparison may be considered only after the schema and rollback process are approved.

## 6. Migration sequence and acceptance gates

1. **Freeze and snapshot:** record the accepted source commit, all active source files, asset manifest and content hashes.
2. **Normalize identities:** map existing slugs/IDs to stable content IDs without changing public URLs.
3. **Transform:** convert each source family through explicit versioned migration scripts; report missing/duplicate IDs and incomplete locale fields.
4. **Reconcile:** compare record counts, ordered lists, localized copy, links, verification IDs, asset references, status and provenance.
5. **Owner review:** approve factual wording, sensitive boundaries, repository visibility and every exception.
6. **Shadow read:** compare database-backed output with TypeScript output without serving it publicly.
7. **Rehearse rollback:** restore the prior published revision and static-source reader; measure recovery and verify stable URLs.
8. **Controlled cutover:** only after separate approval, switch one content family at a time; preserve the static snapshot until release acceptance.

Acceptance requires zero unexplained record loss, zero slug changes, no public exposure of internal content, locale parity for required fields, verified asset checksums, stable metadata/structured data, and a rehearsed rollback.

## 7. Decisions intentionally deferred

- PostgreSQL provider, hosting plan and database project.
- ORM/query layer and migration tooling.
- Exact SQL tables, indexes, constraints and JSON-vs-relational split.
- Admin screen layout and editorial workflow UX.
- Role names, account provisioning and identity provider.
- Public cache/ISR strategy and revalidation implementation.
- Asset storage provider and upload pipeline.
- Whether each family is managed in the CMS or remains code-owned/configuration-owned.

These decisions must be based on the accepted public website and measured operational requirements, not guessed now.

## 8. Change impact and release status

This document is planning/architecture documentation only:

- No application source, public content, dependencies, database, environment variables, API routes, authentication or production behavior changed.
- No database or CMS was provisioned, written, migrated or connected.
- No tests, build, CI, Preview or deployment was run.
- The draft does not authorize Admin/CMS implementation or a production cutover.

**Status:** Draft for engineering review and later owner approval. The public site remains the source of truth until its acceptance gate is completed.


### 2.1 Legacy-source scan result — 2026-12-25

The current integration tree was recursively inspected (188 tracked entries; 69 TypeScript/JavaScript source files). No code import consumer was found for `data/skills.ts` or `data/labs.ts`. The active source map above is therefore updated to the observed imports. The 81-entry legacy skill catalogue and five compact legacy lab records remain preserved; no migration or deletion is authorized. The 32-entry CV selection remains a separate editorial view and must not be expanded automatically to all 44 directory entries.
