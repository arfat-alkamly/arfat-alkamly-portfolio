# DIPEP / Gate Hub — Hybrid Administration Architecture & Delivery Plan

**Document type:** Revised owner-facing architecture and implementation specification  
**Version:** 2.1 — Hybrid Administration + Visitor Intelligence  
**Date:** 2026-12-23  
**Status:** Implementation authorized on 2026-12-23 for the administration branch only. Database writes/migrations, authentication/provider changes, production deployment, merge and changes to the protected `portfolio` branch remain separately gated.  
**Target branch for this document:** `feat/admin-vercel-runtime`  
**Protected public branch:** `portfolio` — no edits, merge or deployment authorized  
**Database reference:** Neon project `wandering-poetry-36251011`, development branch `br-orange-cake-bhkl0lsz`, database `neondb`

## 1. Executive decision

Adopt a **controlled hybrid administration architecture**:

- Six primary owner-workspace pages, with capability-specific tabs represented by the URL query parameter `?tab=...`.
- One separately routed and independently protected `/admin/system` control plane.
- Fifteen product capabilities retained in full, grouped into coherent bounded modules rather than fifteen top-level routes.
- A modular monolith with strict DB/repository, domain/service, route/action and UI boundaries.
- All metrics and operational states sourced from actual database/provider checks. No mock data, fabricated counts, simulated green status or placeholder success.
- Public website remains isolated from this administration redesign. No public branch change or release is implied.

The term **Gate Hub** is treated as the working name for the administration experience, not as a separate application, database, service or deployment. DIPEP remains the product and repository source of truth. No separately committed Gate Hub specification was found in the reviewed source-of-truth documents; this v2 document supersedes the previous seven/eight-area navigation proposal and consolidates it into the approved hybrid model.

### Decision on the user's three questions

1. **Six/seven main areas + query tabs + isolated System:** compatible with the current React/Vite admin shell and owner-only product. It reduces navigation complexity while preserving deep links. Query tabs are navigation state only; they are never an authorization boundary.
2. **Fifteen capabilities in two delivery stages:** preferable to fifteen independent route trees or services. The capability inventory remains complete, but implementation is sequenced by dependency and risk. No capability is dropped.
3. **Required corrections before coding:** resolve hosting/runtime topology (existing Vercel Preview vs older Cloudflare Worker records), reconcile data provenance (60 current content rows conflict with earlier no-import records), verify backup/restore, inspect actual schema/migrations, settle same-origin session/cookie architecture, and decide media storage. Do not code around these unknowns.

## 2. Current-state baseline and limits

The reviewed administration branch is `feat/admin-vercel-runtime`. The public branch `portfolio` is protected from this work.

### 2.1 Observed implementation

- React/Vite administration SPA with a Vercel Node.js Function adapter at `apps/admin/api/router.ts`; the shared API handler is in `apps/admin/src/worker/index.ts`.
- Navigation currently declares Overview, Profile, Engineering, Research, Content, Publishing, Activity and System. The first six non-overview content areas still reuse the generic `ContentManager` with filtered content types; Activity uses `AuditLog`; System is explicitly planned/disabled. Navigation presence is not proof of completed domain workflows.
- Generic content create/update/revision/archive/publish and owner-protected API code exists. Dedicated complete domain forms, media workflows, taxonomy, relations, settings, and restore/revert flows are not complete end-to-end.
- API authorization uses Neon Auth JWT verification through the server-side JWKS plus an active matching `admin_accounts` owner row. The browser retrieves a token via Neon Auth and sends Bearer authorization. A complete HttpOnly-cookie/BFF-only authorization model has not been adopted.
- Public registration is disabled in the inspected Neon Auth development configuration. Email verification is not required and MFA is not configured; production security acceptance remains blocked pending a separately approved stronger owner-authentication design.
- Vercel project environment-variable records were inspected without decrypting values: `DATABASE_URL`, `NEON_AUTH_BASE_URL`, `NEON_AUTH_JWKS_URL` and `NEON_AUTH_COOKIE_SECRET` are targeted to Preview/Development; no Production targets were returned. Do not infer that secret values are valid solely from the presence of records.
- The latest READY Vercel Preview inspected is an older deployment at commit `8e828f253a769492a312df6182684581361a274a`; it does not include the current security/test changes. A current-commit READY Preview is not established.
- Cloudflare deployment is not a target; Vercel is the selected hosting platform. The unused Cloudflare Vite/config files and their dependencies were removed from the admin package. The shared Worker handler remains because the Vercel API adapter calls it; it is not a Cloudflare deployment.
- Playwright browser smoke tests, worker authorization/CORS contract tests, CodeQL, Semgrep and npm dependency audit have been added. Their scope and exact latest run status are recorded below and in `EXECUTION_REGISTERS.md`.
- A read-only Neon grant inspection found `dipep_admin_vercel_runtime` has direct SELECT/INSERT/UPDATE/DELETE grants across all 13 public application tables, including `admin_accounts`, `content_revisions` and `audit_events`. The application does not need these broad privileges. A least-privilege migration has been prepared as `0008_runtime_least_privilege_pending_approval.sql`; it has NOT been applied.
- Public API CORS handling was tightened to reject untrusted origins before querying Neon. Regression tests cover this behavior and unauthenticated owner endpoints.
- A live Preview health response exposed a misleading hardcoded state: it returned `awaiting-owner-provisioning` solely because runtime variables existed. Read-only Neon checks confirmed one active owner row and one matching Neon Auth user. The health route now requires all four runtime variables (including the private cookie secret), probes the JWKS endpoint with a bounded timeout, checks Neon connectivity, and verifies exactly one active owner before reporting `ready`. This corrected health implementation is CI-verified but not yet live-verified because the current Vercel Preview is older than the change.

### 2.2 Observed development database counts

Read-only point-in-time inventory:

| Relation | Rows |
|---|---:|
| `content_items` | 60 |
| `content_translations` | 120 |
| `content_revisions` | 60 |
| `audit_events` | 1 |
| `media_assets` | 0 |
| `media_translations` | 0 |
| `taxonomy_terms` | 0 |
| `site_settings` | 0 |
| `content_media` | 0 |
| `content_relations` | 0 |

Observed distribution: 9 projects, 17 credentials, 17 labs, 13 research records and 4 skill-group records. The 44 canonical individual skills may or may not be represented inside those four group payloads; this is unverified. Profile, education and experience completeness is not established. Inspected content was draft/private.

Historical execution entries say no import had occurred and the pre-import snapshot held empty content tables, while the current development database contains 60 records. Read-only timestamp inspection found all 60 content rows created at `2026-12-22T18:07:47Z`, all 60 initial revisions and the audit event created at `2026-12-22T18:09:26Z`. The branch named `pre-content-import-snapshot` exists (`br-purple-queen-bhbgr442`) and was created at `2026-12-18T23:39:01Z` from development parent LSN timestamp `2026-12-18T23:38:28Z`; the current content timestamps on 2026-12-22 post-date it by several days. The chronology is consistent with a pre-import candidate snapshot, but the branch has no usable Neon endpoint (`endpoint not found`), so its row counts, schema/data state and restore capability could not be verified. Treat it as a candidate recovery point only, not a verified backup. The import source, actor and source hash remain unresolved.

**Mandatory rule:** no re-import, overwrite, delete, schema migration or public exposure until provenance and a usable recovery path have been verified. Row counts are not proof of data completeness or provenance.

### 2.3 Verification status

The following automated checks have been implemented:

- Admin Vite production build and TypeScript typecheck.
- Unit/domain contract tests and Worker-level API guard/CORS tests.
- Playwright Chromium smoke tests for the unauthenticated Arabic sign-in screen and Arabic/English locale switching. These tests mock network authentication and do NOT prove live Neon Auth login, session persistence, owner authorization, CRUD or publishing.
- CodeQL JavaScript/TypeScript analysis.
- Semgrep default rules.
- npm production dependency audit. The earlier report identified high-severity advisories in `better-auth 1.7.12` and `zod 4.1.12`; package versions were upgraded to `better-auth 1.7.31` and `zod 4.6.7`, and the latest observed audit run passed.
- A committed npm lockfile was generated with Node 22.23 and validated using `npm ci`. CI workflows now use deterministic `npm ci`.

A GitHub Actions validation run on commit `df560939450d487280ebfa4819d3b99074373c0f` passed Vite build, typecheck and unit/Worker tests. Playwright run `51197919324` passed its two browser smoke tests. CodeQL run `51197897554` passed. Semgrep and npm audit passed in run `51198657042`. These results are commit-specific; do not represent them as live end-to-end acceptance of the current system.

Current blockers and limits:
- The latest admin CI suite passed on source commit `7c5a775050281328102895bdd702697343804477`: Vercel SPA build, expanded TypeScript typecheck, 17 unit/Worker contract tests, Playwright browser smoke, CodeQL, Semgrep and full npm audit across production and development dependencies. The audit report recorded zero vulnerabilities across 86 dependency entries. The public Next.js typecheck/build passed in cross-project run `51201479002`.
- The current source changes have not been verified in a new READY Vercel Preview; the last READY deployment is older than the current security work.
- Real owner sign-in/session restoration and authenticated browser CRUD/publish flows have not been run as E2E tests.
- No DB write, DDL, grant change, migration, import, backup/restore drill or auth-provider setting change has been performed during this review.
- Existing 60-row content provenance and a verified restore point remain unresolved.
- The runtime DB role remains overprivileged until migration 0008 is separately approved and applied.
- MFA is absent and email verification is not required in the current Neon Auth development configuration. Production readiness is not accepted.
- Media upload/storage, analytics integration, specialized domain forms, System control plane, public-site live integration and final cross-project regression remain incomplete.

## 3. Product information architecture — six workspaces + System

The six workspaces below are the top-level navigation. The tab keys are stable, lowercase URL state identifiers. Tabs must be lazy-loaded and fetch only their own required data.

| Primary route | Workspace | Query-tab keys | Included capabilities |
|---|---|---|---|
| `/admin/overview` | Overview | `summary`, `quality`, `traffic` | Live content totals, lifecycle distribution, actionable data/translation/SEO gaps, recent activity summary, safe shortcuts, Visitor Intelligence analytics and session/event insights |
| `/admin/profile` | Profile & CV | `identity`, `cv`, `education`, `experience`, `skills`, `organizations` | Identity, CV, education, experience, skills/groups/proficiency, organizations/partnerships |
| `/admin/engineering` | Engineering | `projects`, `labs` | Projects/products, labs/experiments, technical documentation and related content |
| `/admin/research` | Research & Credentials | `research`, `credentials` | Research ideas, publications, research records, certificates, issuers, dates and verification attachments |
| `/admin/content` | Pages & Media | `pages`, `navigation`, `media`, `localization` | Pages/sections, navigation ordering, media library, Arabic/English translations |
| `/admin/publishing` | Publishing & Discovery | `queue`, `seo`, `preview` | Draft/review/publish/archive queue, public preview, SEO metadata and indexability |
| `/admin/system` | System (separate control plane) | Path-local sections: `health`, `sessions`, `audit`, `settings` | Auth/account state, session operations, audit events, configuration, privileged diagnostics |

This is the complete **15-capability matrix**:
1. Overview and data-quality summary.
2. Profile and CV/resume.
3. Education.
4. Experience and leadership.
5. Skills, groups and taxonomy.
6. Organizations and partnerships.
7. Projects and products.
8. Labs and experiments.
9. Research and publications.
10. Credentials and certificates.
11. Pages, sections and navigation.
12. Media and documents.
13. Arabic/English localization.
14. Publishing and SEO.
15. Protected System operations (health, sessions, audit and settings).

Publishing and SEO remain distinct functional submodules inside the Publishing & Discovery workspace; System is a separate route and authorization boundary. The 15-capability inventory is a product coverage matrix, not a count of routes or backend services.

### 3.1 Route and tab behavior

- `/admin` redirects to `/admin/overview`.
- Each workspace has one canonical route. `?tab=` identifies the selected tab, e.g. `/admin/profile?tab=skills`.
- Unknown tab keys resolve to that workspace's safe default tab and replace the invalid query value; no data mutation occurs.
- Browser back/forward restores the selected tab.
- Direct links are supported, but each route and API independently enforces server authorization.
- Tab content is lazy-loaded; changing tabs does not fetch all workspace data.
- Query strings contain no secrets, session identifiers, private record payloads or authorization claims.
- System uses a separate route group/layout and stricter server-side policy. It must not be mounted as a normal tab under a general workspace route.

### 3.2 UI composition

- Desktop: persistent collapsible sidebar, compact global header, workspace title/breadcrumb, contextual actions and focused content canvas.
- Tablet: collapsible navigation and adaptive tables/forms.
- Mobile-first: drawer navigation, stacked summaries, card/list alternatives for wide tables, touch-sized controls; no page-level horizontal overflow.
- Consistent design tokens, typography, spacing, field states, tables, filters, dialogs, toasts and empty/error/loading/success states.
- Data tables use server pagination, sorting and filtering; no unbounded client-side loading.
- Each content domain receives purpose-built forms and validation. JSON editing is an advanced diagnostic affordance only, not the normal content workflow.
- Use restrained motion and respect reduced-motion settings.
- Arabic RTL and English LTR must be tested across navigation, tables, forms, dialogs, charts, icons, mixed-direction strings and URL changes.

## 4. Fifteen capability requirements and ownership

| Capability | Owner module | Minimum functional behavior |
|---|---|---|
| Overview | Dashboard | DB-backed counts, lifecycle totals, recent audit summary, actionable completeness gaps; no invented service status |
| Profile & CV | Identity/CV | Edit approved identity, localized biography/links and compose/export versioned CV from approved structured records |
| Experience | Identity | CRUD/archive roles, responsibilities, leadership and dates |
| Skills | Taxonomy | Individual skills, groups, proficiency model, relationships and evidence |
| Organizations | Identity/Relationships | Organization, role, partnership and initiative records |
| Projects | Engineering | Create/edit/archive/restore, classification, ordering, featured flag, media and relations |
| Labs | Engineering | Structured lab/experiment records, documentation, status and relationships |
| Research | Research | Ideas, research records, publications and citations/references |
| Credentials | Credentials | Issuer, title, issue/expiry dates, verification URL and controlled attachments |
| Pages/navigation | Site Content | Page composition, typed sections, navigation menus/items and ordering |
| Media | Media | Secure upload, validation, metadata, localization, references, replacement and safe deletion |
| Localization | Localization | Arabic/English translations, completeness, fallback policy and direction |
| Publishing | Publication | Review/publish/unpublish/archive/restore, preview and audited state transitions |
| SEO & System operations | SEO / System | SEO metadata and indexability; the separate System route provides health, sessions, audit and settings under privileged access |

The fifteen capability domains are tracked separately from the number of routes and backend modules. Publishing and SEO share one workspace but retain distinct workflow responsibilities; System remains a separate protected route and authorization boundary.


## 4.1 Visitor Intelligence, Analytics & Interaction Tracking

Visitor Intelligence is a cross-cutting capability owned by the Overview workspace, exposed initially at `/admin/overview?tab=traffic`. It does not create a sixteenth top-level capability or weaken the fifteen-capability matrix. The feature is delivered in Stage 2 after Stage 0 provider, privacy and event-contract decisions.

### Product outcomes
The owner must be able to understand traffic volume and the real chronological journey through the public site: when a session began and last showed activity; which pages, sections and content records were viewed; which buttons, navigation items and outbound links were clicked; which supported actions occurred; and the order and timestamp of those events. Analytics must distinguish anonymous visitors, returning pseudonymous visitors, contacts who voluntarily submitted information, and any future authenticated public users.

### Dashboard metrics and filters
Provide provider-backed, date-filterable and comparable metrics: unique visitors, sessions, page views, new/returning visitors, average session duration, engaged sessions and documented engagement definition, pages/session, bounce or non-engagement rate with provider-specific definition, landing/exit pages, traffic sources/referrers, approximate geographic distribution, devices/browsers/OS, popular content and interaction performance. Support today, 7/30/90-day ranges, custom ranges and previous-period comparison. Every metric must show its date range, source and definition where ambiguity exists.

### Session registry and visitor detail
Provide a paginated session registry with pseudonymous visitor ID, session ID, start time, last activity, end time when reliably observed, calculated duration, landing/last page, page-view count, referral/source, approximate geography, device/browser/OS, new/returning classification and prior-session count where supported. Opening a session shows its ordered event timeline. Visitor detail shows available identity classification, first/last visit, session history, page/content views, interactions, outbound links and event timeline, and only contact details explicitly submitted by the visitor or an authorized authenticated identity.

### Event taxonomy and chronological activity
Define a versioned event schema and stable names for page views, section/navigation changes, project/content detail views, credential/research/lab views, button/link clicks, GitHub/LinkedIn/Telegram and other outbound clicks, verified file downloads, media play where applicable, internal search, locale changes and successful contact-form submission. Events carry only relevant fields: event name/time, page path, safe element identifier/label, content ID/type, locale, session ID, pseudonymous visitor ID and allowlisted event properties. Do not capture form field contents, passwords, tokens, full URLs containing sensitive query values, or arbitrary DOM text. Distinguish impressions/views, clicks, download initiation and verified download completion; do not infer one from another.

### Content and interaction analysis
Report most-viewed projects, credentials, research and labs; most-viewed pages and landing/exit pages; most-clicked buttons/links and outbound destinations; navigation paths and transitions; repeat-viewed content; engagement by workspace/content type and locale. Keep views, clicks, media plays and completed downloads as separate event classes. Support filters by date, page, content ID/type, event, source, geography and device when those dimensions are available.

### Visitor identity and contact governance
- Anonymous visitors remain anonymous. Use a random/pseudonymous identifier only when justified and permitted; do not infer a name/email from a visit.
- A visitor who submits a contact form may have the exact fields they supplied stored in the contact workflow. Link that contact to analytics activity only where the purpose, notice and consent/legal basis support the linkage.
- Future authenticated public users may be linked to account identity only under an explicit reviewed policy.
- No covert fingerprinting, credential harvesting, email discovery, cross-site identity enrichment or hidden deanonymization.
- Restrict contact details and message contents more tightly than aggregate analytics; redact them from routine logs and exports.

### Integration, storage and APIs
Evaluate PostHog or another privacy-appropriate analytics provider using event fidelity, privacy controls, data residency, retention/deletion, cost, export/API support and operational fit. Keep raw analytics in the selected analytics provider where practical; do not duplicate event-level personal data in the CMS database without a documented need and ADR approval. If a local operational index is required, define minimal pseudonymous session/event projections, retention and deletion semantics before migration. Analytics APIs are owner-only, server-authorized, paginated, bounded and rate-limited. Proposed contracts include overview metrics, session list/detail, visitor detail and content/interaction reports. No provider-specific SDK or schema is assumed implemented by this plan.

### Privacy, security and data quality
Apply data minimization, purpose limitation, consent/notice review, retention/deletion controls, access logging, redaction, secure transport and least-privilege access. Exclude internal/test traffic through a documented mechanism. Do not collect sensitive form content or secrets. Geographic data is approximate only. Status labels must distinguish Connected (connection verified), Collecting (real events observed), No Data Yet, Not Configured and Error (diagnostic evidence exists). Never show mock counts, invented visitors, simulated green health or unsupported claims of completed downloads.

### Delivery and acceptance
- **Stage 0:** inventory current public-site routes and interactive elements; compare providers; define event taxonomy, identity/linkage rules, consent/privacy and retention; create ADR-008.
- **Stage 1:** define contracts and dashboard shell/reading interfaces without public tracking or production data changes; establish access-control and empty/error/not-configured states.
- **Stage 2:** after separate approval, integrate tracking into the public site, verify actual event ingestion, enable session timelines and content reports, and activate contact linkage only for voluntarily supplied/authorized identity.
- Acceptance requires verified real-source metrics; session details and ordered timestamps; page/content and interaction attribution; accurate distinction between views/clicks/download initiation/completion; privacy-safe anonymous identity; explicit contact submission linkage; effective owner-only authorization; search/filter/date comparison; retention/deletion controls; and recorded security, privacy, performance and integration evidence.

**Approval boundary:** building administration-side contracts and non-tracking UI may occur only within the separately approved administration scope. Adding tracking code/SDK to the public site, changing branch `portfolio`, enabling production collection, provisioning analytics infrastructure, changing database schema or exporting personal data requires a separate explicit owner approval after ADR-008 and impact review. No such action is authorized by this specification.

## 4.2 Public Website Integration & Content Source of Truth

The public Next.js website and the DIPEP administration database currently operate as separate content sources. This is a confirmed integration gap, not a visual/UI issue.

### Current public-site source map (read-only inspection of `portfolio`)

| Public capability | Current source | Neon mirror | Integration state |
|---|---|---:|---|
| Home / featured projects | `data/projects.ts` plus page copy | 9 project rows | Static; no runtime DB fetch |
| Project directory and case studies | `data/projects.ts`, `app/projects/[slug]/page.tsx` detail/research brief objects | 9 project rows | Summary fields mirrored; deep case-study body not populated |
| Skills directory | `app/skills/SkillsExplorer.tsx` hardcoded domain/skill/level/note objects | 4 skill-group rows | Shape mismatch: DB currently stores string items, not per-skill level/note |
| CV skills | `data/skills.ts` | 4 skill-group rows | Static |
| Labs | `data/labs-directory.ts` (17 records); legacy `data/labs.ts` also exists with 5 records | 17 lab rows | Static; canonical dataset must be selected explicitly |
| Credentials | `data/credentials.ts` | 17 credential rows | Static; verify media and document mapping before cutover |
| Research | `app/research/page.tsx` local 13-item catalog | 13 research rows | Static; DB translations contain category/question/method/outcome/tags |
| About/profile and CV identity | page components and local copy | No profile/education/experience rows | Not yet modeled as live records |
| Organizations | `app/organizations/edunivora/page.tsx` local product/founder copy | No organization rows | Static; not represented in current DB |
| Media | `public/**` assets and static paths | `media_assets=0`, `media_translations=0`, `content_media=0` | No managed-media pipeline or asset linkage |

### Confirmed Neon content state

- 60 rows exist: 9 projects, 17 credentials, 17 labs, 13 research items and 4 skill groups.
- 120 translations and 60 revisions exist.
- All 60 content rows are `draft` + `owner_private`; none are eligible for the public projection.
- Credential, research and skill translations are marked complete in both locales. Lab translations are draft in both locales. Project translations are draft in both locales.
- The public API correctly filters to `published` + `public` records and complete locale translations. Therefore, with the current data states, it should return no public records. Do not change statuses merely to make the website appear connected.
- Existing slugs and counts align with the public datasets, but source-manifest provenance and exact full-payload equivalence still require verification. Do not re-import or overwrite rows based on count similarity alone.

### Existing public API contract

The admin Worker already exposes `GET /api/public/content` and uses explicit payload/body key allowlists, locale filtering, cache headers and an origin allowlist. The allowlist now has an explicit entry for all fourteen supported content types; project body projection includes the case-study sections required by the public project route.

Important runtime boundary:
- The public Vercel project `arfat` currently has no environment variables configured.
- The admin Vercel project has its own server-side Neon/Auth runtime variables. Do not copy its privileged database URL or auth secrets into the public site.
- Preview deployments are protected; the public API must be tested through a stable, intentionally public read-only projection endpoint, not by weakening preview protection.
- The API's CORS allowlist contains the stable public site origins. Prefer server-side fetching from Next.js so the browser never receives database credentials and CORS is not treated as authorization.

### Required integration design

1. Introduce a server-only public-content adapter in the Next.js application, with a single configured API base URL and strict response validation.
2. Keep static content as a temporary fallback until the matching DB record is published, public, locale-complete and passes shape validation. Merge by stable slug; never replace a good static record with an empty or malformed API response.
3. Preserve current page-specific content during migration. Project detail pages require structured case-study sections; skills require per-skill levels/notes; profile, education, experience and organization content need explicit records; media requires asset references and localization.
4. Add contract tests for all fourteen public projections and page adapters. Test Arabic and English independently.
5. Verify a complete owner workflow in Preview: edit -> save -> revision -> submit/review -> publish -> public API projection -> public page render -> unpublish/rollback. No record becomes public during compatibility testing.
6. Configure only a least-privilege, read-only public data path after a reviewed deployment design. Never expose `DATABASE_URL`, Neon Auth secrets, or admin Bearer tokens to browser code.

### Explicit boundary

The protected `portfolio` branch remains read-only. Public-site integration code is developed on a separate test branch. Admin API and schema-contract changes remain on `feat/admin-vercel-runtime`. No production environment variable, deployment, migration, publication or merge is implied by this section.


## 5. Logical data model and database specification

This section is a **target logical schema**, not a claim that every table or column already exists. Before a migration, inspect the exact live DDL, Drizzle schema, migration history, constraints, indexes, privileges and existing rows. Prefer additive, compatible migrations. Do not recreate existing relations or rename columns blindly.

### 5.1 Existing relation families to preserve and reconcile

- `content_items`
- `content_translations`
- `content_revisions`
- `audit_events`
- `media_assets`
- `media_translations`
- `taxonomy_terms`
- `site_settings`
- `content_media`
- `content_relations`
- `admin_accounts` and provider-managed `neon_auth` relations

The physical schema and migration state must be read from the branch before any SQL is authored.

### 5.2 Canonical tables and key fields

**A. Identity and access**
- `admin_accounts`: `id` UUID PK, `auth_user_id` unique FK/reference to provider user ID, `email` citext unique, `role` constrained to `owner` initially, `status` constrained to active/disabled, `created_at`, `updated_at`, `last_seen_at`. Never store password hashes here if Neon Auth owns credentials.
- Auth sessions remain provider-managed. Do not duplicate passwords or session tokens in application tables. Add an application session index only if a verified provider API cannot supply the required owner session view; store opaque provider session ID, owner ID, created/last-seen/expiry/revoked timestamps, and minimal device label only. Never store raw cookie/token.
- Authorization policy is server-side and deny-by-default. One owner is the only active role for this scope.

**B. Content core**
- `content_items`: `id` UUID PK; `content_type` constrained enum/text allowlist; `slug`; `status` (draft/review/published/archived); `visibility` (private/public); `is_featured`; `sort_order`; `version` integer; `created_at`, `updated_at`, `published_at`, `archived_at`, `deleted_at` nullable; `created_by`, `updated_by`; `last_operation_id` idempotency/concurrency marker. Keep type-scoped slug uniqueness if required by current content (e.g. same slug across different content types).
- `content_translations`: `id` UUID PK; `content_id` FK; `locale` constrained to `ar|en`; localized `title`, `summary`, `body` (structured/typed JSON only where contract allows), `slug` if locale-specific routing is required, `seo_title`, `seo_description`, `alt_text` where applicable; `translation_status`; timestamps; unique `(content_id, locale)` unless a versioned translation model is explicitly selected.
- `content_revisions`: immutable revision ID, `content_id` FK, `version`, `actor_id`, `operation`, `snapshot` JSONB, `created_at`, `change_summary`; unique `(content_id, version)`. Application DB role cannot update/delete revisions.
- `content_relations`: `id`, `source_content_id`, `target_content_id`, `relation_type`, `sort_order`, `created_at`; unique source/target/relation tuple; FK and no self-reference where prohibited.
- `taxonomy_terms`: `id`, `parent_id` nullable FK, `taxonomy`, `slug`, `sort_order`, `is_active`, timestamps; unique `(taxonomy, slug)`.
- Optional domain extension tables only where structured invariants/querying justify them: `credential_details`, `project_details`, `lab_details`, `research_details`, `education_details`, `experience_details`, `organization_details`. Avoid one generic untyped JSON blob for all domain semantics. Use typed columns/tables for searchable, constrained fields; use JSONB only for bounded extensible attributes with schemas.

**C. Pages and navigation**
- `site_pages`: `id`, `page_key` unique, `route_path` unique, `status`, `visibility`, `sort_order`, timestamps, `created_by`, `updated_by`.
- `page_sections`: `id`, `page_id` FK, `section_key`, `section_type` allowlist, `sort_order`, `is_enabled`, typed `config` JSONB validated by section-type schema; optional content reference; unique `(page_id, section_key)`.
- `navigation_menus`: `id`, `menu_key` unique, `status`, timestamps.
- `navigation_items`: `id`, `menu_id` FK, `parent_id` nullable self-FK, `label_key` or localized translation reference, `href`, `target` constrained, `sort_order`, `is_enabled`; prevent invalid parent cycles in application validation.

**D. Media**
- `media_assets`: `id`, opaque `storage_key` unique, `original_filename` sanitized display-only, `detected_mime`, `extension`, `size_bytes`, `sha256`, `width`, `height`, `duration` optional, `asset_kind`, `visibility`, `processing_status`, `uploaded_by`, timestamps, `deleted_at`.
- `media_translations`: `id`, `media_id` FK, `locale`, `alt_text`, `caption`, `description`, unique `(media_id, locale)`.
- `content_media`: `content_id` FK, `media_id` FK, `usage_role`, `sort_order`, optional display metadata; unique relation as appropriate.
- Object bytes live in an approved private object store, not PostgreSQL. No storage provider/bucket is assumed ready; storage ADR and private-bucket verification are prerequisites. Public delivery must be an explicit allowlisted projection; private files require authorization or short-lived access.

**E. Publishing, SEO, settings and audit**
- `seo_metadata`: owner type/ID or page FK, locale, `title`, `description`, `canonical_path`, `robots_policy`, `og_media_id`, `structured_data_type`, timestamps; unique per resource and locale. Validate canonical/hreflang relationships.
- `site_settings`: `key` PK, `value` JSONB constrained by per-key schema, `classification`, `updated_by`, `updated_at`; never store secrets here.
- `publication_events` (optional if audit event model does not adequately represent transitions): `id`, `content_id`, `from_status`, `to_status`, `actor_id`, `reason`, `created_at`, idempotency key.
- `audit_events`: append-only `id`, `actor_id`, `action`, `resource_type`, `resource_id`, `outcome`, `request_id`, safe `metadata` JSONB, `created_at`; do not store passwords, tokens, cookies, full sensitive payloads or raw private file URLs. Use a privacy-reviewed retention policy.

### 5.3 Constraints, indexes and integrity

Required logical constraints (apply only after checking existing schema and data):
- PKs on all entities; FKs for every owned relationship with deliberate RESTRICT/CASCADE policy.
- Unique `(content_type, slug)` if slugs are type-scoped; unique `(content_id, locale)` for translations.
- Check constraints for valid status, visibility, locale, positive file size, supported MIME/type and non-negative sort order.
- Unique `(content_id, version)` for revisions; append-only DB privileges for revisions/audit.
- Indexes: `content_items(status, content_type, updated_at DESC)`; partial index for `visibility='public' AND status='published'`; `content_items(content_type, sort_order, id)`; `content_translations(content_id, locale)`; `content_translations(locale, slug)` if localized slugs; `audit_events(created_at DESC)`; `audit_events(resource_type, resource_id, created_at DESC)`; `media_assets(processing_status, created_at DESC)`; relation indexes on both FK directions; `navigation_items(menu_id, parent_id, sort_order)`; `seo_metadata(resource, locale)`.
- Avoid speculative indexes. Confirm with representative EXPLAIN/ANALYZE after query shapes exist.
- Use UTC timestamps; localize display only. Scheduling is not enabled until timezone semantics and a scheduler are approved and tested.
- Use transactions for content + translation + revision + audit + lifecycle transitions; use idempotency/optimistic concurrency for retryable mutations.
- Soft archive is default. Hard deletion is a separate privileged retention workflow with reference checks, audit and recovery evidence.

### 5.4 Publication state machine

Allowed default transitions:
- `DRAFT -> REVIEW`
- `REVIEW -> DRAFT` (return for correction)
- `REVIEW -> PUBLISHED` only after all policy gates pass
- `PUBLISHED -> DRAFT` or `ARCHIVED` via explicit unpublish/archive command
- `ARCHIVED -> DRAFT` via restore command
- no direct client-supplied status update bypasses transition use cases.

Publication checks: owner authorization; required localized fields; selected locale completeness; slug uniqueness; public visibility; media availability/visibility; disclosure rules; SEO policy; no private field in public projection. Publish, unpublish, archive and restore each create revision/audit evidence.

## 6. Backend architecture and API contracts

### 6.1 Layer boundaries

- `db/schema`, `db/migrations`, `repositories/`: persistence only; parameterized queries; no HTTP/UI concerns.
- `domain/`: entities, value objects, lifecycle rules, authorization policies and invariants; no framework/DB imports.
- `services/` or `application/`: use cases, transactions, orchestration, Zod/contract validation and typed results.
- `routes/` or `actions/`: transport adapters, authentication context, request parsing, rate limit, call use cases, safe response mapping.
- `ui/`: route layouts, tab shells, domain screens and accessible reusable components; never directly access DB.
- `observability/`: structured redacted logs, request IDs and metrics.

No cross-module direct repository access. Modules expose application interfaces. Avoid premature microservices, event broker and duplicated domain models.

### 6.2 Route contracts (proposed target)

All `/api/admin/**` endpoints require an authenticated owner and server-side authorization. All mutations validate request bodies against strict schemas, reject unknown fields where practical, and return a consistent safe error envelope.

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/admin/overview` | Real DB-backed content and lifecycle metrics |
| GET/POST | `/api/admin/content` | Paginated list / create draft |
| GET/PATCH | `/api/admin/content/:id` | Read / version-checked update |
| POST | `/api/admin/content/:id/submit-review` | Draft to review |
| POST | `/api/admin/content/:id/publish` | Validated publication |
| POST | `/api/admin/content/:id/unpublish` | Remove from public projection |
| POST | `/api/admin/content/:id/archive` | Soft archive |
| POST | `/api/admin/content/:id/restore` | Restore archived item |
| GET | `/api/admin/content/:id/revisions` | Immutable revision history |
| GET/POST/PATCH | `/api/admin/profile/**` | Identity, CV, education, experience, skills and organizations |
| GET/POST/PATCH | `/api/admin/engineering/**` | Projects, labs and relations |
| GET/POST/PATCH | `/api/admin/research/**` | Research and credentials |
| GET/POST/PATCH | `/api/admin/pages/**` | Pages, sections and navigation |
| GET/POST/PATCH | `/api/admin/media/**` | Metadata and authorized upload lifecycle |
| GET/POST/PATCH | `/api/admin/localization/**` | Locale inventory and translation operations |
| GET/PATCH | `/api/admin/seo/**` | SEO metadata, indexability and preview |
| GET | `/api/admin/audit` | Paginated append-only audit events |
| GET | `/api/admin/analytics/overview` | Provider-backed visitor and traffic metrics with date range and comparison | 
| GET | `/api/admin/analytics/sessions` | Paginated visitor sessions with bounded filters | 
| GET | `/api/admin/analytics/sessions/:id` | Authorized session details and chronological event timeline | 
| GET | `/api/admin/analytics/visitors/:id` | Pseudonymous visitor summary and linked sessions; contact fields only where explicitly submitted/authorized | 
| GET | `/api/admin/analytics/content` | Content views, interactions, outbound clicks and verified downloads |
| GET | `/api/admin/system/health` | Private, bounded component health checks |
| GET/POST | `/api/admin/system/sessions` | List/revoke owner sessions, subject to provider API support |
| GET/PATCH | `/api/admin/system/settings` | Typed non-secret settings |
| GET | `/api/health` | Minimal public liveness only; no DB details, versions, secrets or provider internals |
| GET | `/api/public/content` | Published public allowlisted projection only |

These are logical contracts; actual path nesting may follow existing API conventions after runtime ADR and code inventory. Do not create placeholder endpoints that return fabricated success.

### 6.3 Authentication, cookies, authorization and CSRF

- Keep Neon Auth as the current identity provider unless ADR evidence justifies change; do not recreate password storage.
- Preferred target is a same-origin BFF/session boundary using provider-supported secure HttpOnly cookies. Required attributes: `HttpOnly`, `Secure` in deployed environments, explicit `SameSite` policy, narrow `Path`, and appropriate expiry/rotation. Cross-site auth flows may require `SameSite=None; Secure` plus strict CSRF/origin protections; decide from actual origin topology, not guesswork.
- Do not persist privileged JWT/session tokens in localStorage or expose them to browser JavaScript.
- Verify signature, issuer, audience, expiry, subject, active owner allowlist and role on the server. Never trust role/owner claims supplied by UI.
- Every API and server action performs its own authz check. UI route guards are only UX.
- CSRF: validate Origin/Referer for unsafe methods, use synchronizer or signed double-submit token as appropriate, and test cross-origin form/fetch attacks. SameSite alone is defense-in-depth, not the sole control.
- Re-authenticate for session revocation, account recovery, security settings and other high-impact operations where supported.
- Rate-limit login, password recovery and sensitive mutations using a shared, abuse-resistant mechanism. Storage/edge choice requires ADR; do not assume an unprovisioned KV/Redis service.
- Error responses must not reveal whether an email exists or disclose provider diagnostics.

### 6.4 Validation, injection and output safety

- Strict server schemas at every trust boundary; normalize strings, bound lengths/arrays/numbers, validate enums/URLs/IDs and reject malformed payloads.
- Parameterized SQL/ORM queries only; no string concatenation for user-controlled SQL.
- Contextual output encoding; do not render raw HTML. If rich text is required, use a narrow allowlist sanitizer and safe renderer.
- Content Security Policy and security headers as defense-in-depth; test inline script requirements before enforcement.
- Rate limits and pagination bounds on list/search routes; no unbounded query.
- Uploads: allowlisted file types, inspect actual bytes/signatures, size/dimension limits, generated opaque storage keys, safe processing, checksum, private-by-default, no executable serving, malware scanning only if an approved capability is available. Never trust filename or browser MIME alone.

### 6.5 Audit and error handling

- Every successful mutation and security-relevant failure creates an appropriate structured event; content change + revision + audit are atomic.
- Audit events include actor, action, resource, outcome, request ID and safe metadata; never include secret or full private payload.
- Use a consistent error taxonomy: `VALIDATION`, `UNAUTHENTICATED`, `FORBIDDEN`, `NOT_FOUND`, `CONFLICT`, `RATE_LIMITED`, `DEPENDENCY_UNAVAILABLE`, `INTERNAL`.
- Public errors are generic; private diagnostics are owner-only and redacted.
- Health checks distinguish liveness, readiness and dependency status. A DB status is reported only after an actual bounded DB probe. Auth status is reported only after an actual supported provider check. Do not expose detailed health internals publicly.

## 7. Security-by-design control matrix

| Control | Design requirement | Acceptance evidence |
|---|---|---|
| Authentication | Provider-backed owner identity, secure session boundary | Login/logout/expiry/revocation tests |
| Authorization | Server-side deny-by-default on every admin read/write | Anonymous, non-owner and object-ID negative tests |
| Session cookies | HttpOnly/Secure/SameSite/path/expiry/rotation | Browser cookie inspection and session tests |
| CSRF | Origin validation plus token strategy for unsafe requests | Cross-site request tests |
| SQL injection | Parameterized access, bounded filters | Injection test corpus and query review |
| XSS | Context encoding, sanitized rich text, CSP | Stored/reflected XSS tests |
| SSRF | Restrict server-side URL fetchers and remote imports | URL allowlist and private-network denial tests |
| Upload abuse | MIME/signature/size/dimension checks, opaque keys | Malformed/oversize/mismatch/private-access tests |
| Data leakage | Explicit public projection, no private cache | Public endpoint and cache-negative tests |
| Rate abuse | Login and sensitive-operation limits | Burst/lockout/retry tests |
| Audit integrity | Append-only records and atomic writes | Mutation-to-audit consistency tests |
| Secrets | Managed environment only, redacted logs | Secret scan and log review |
| Recovery | Verified backup and restore drill | Recorded restore evidence |
| Supply chain | Lockfile, dependency scanning, CI checks | Reproducible pipeline evidence |

Use OWASP Top 10 and OWASP ASVS 5.0.0 as verification references. No certification claim is implied.

## 8. HCI, accessibility and performance

- Mobile-first, responsive at phone/tablet/desktop breakpoints; no horizontal page overflow.
- Keyboard-first operation, visible focus, semantic landmarks, labels, dialog focus management, accessible tables/forms and status announcements.
- Arabic/English first-class locale support, correct RTL/LTR layout and bidirectional text isolation.
- Explicit loading, empty, error, success, disabled, pending and stale states.
- Confirm irreversible/high-impact actions; provide undo/restore where safe.
- Preserve user input on validation/dependency failure.
- Avoid excessive dashboard cards and redundant indicators; prioritize actionable information.
- WCAG 2.2 AA remains the platform target (which includes the WCAG 2.1 AA baseline requested); verify applicable criteria with automated and manual testing.
- Query-specific lazy loading, server pagination, bounded queries and measured indexes.
- Targets after a reproducible test profile is defined: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1; Lighthouse Performance ≥ 90. Do not report targets as achieved without evidence.

## 9. Two-stage delivery plan

### Stage 0 — Readiness and design closure (no application writes)
**Outputs:** topology ADR; source/schema/migration inventory; DB provenance report; snapshot/restore verification; auth/session and cookie ADR; storage ADR; route contracts; ERD; threat model; baseline typecheck/build/test report.

**Gate:** unresolved runtime, data provenance, restore, auth and storage decisions are either resolved or explicitly block the affected workstream. No implementation begins on top of an unknown recovery state.

### Stage 1 — Secure functional core
**Scope:** secure owner access; hybrid shell and route map; live overview; Profile/CV core; education/experience/skills/organizations; projects/labs; research/credentials; content lifecycle; revisions/audit; public/private projection contract.

**DB outputs:** approved additive migrations, constraints/indexes, domain records and translations, revisions/audit. Existing 60 records are reconciled before any import/write. Do not reset or replace the database.

**Backend outputs:** server-side authz; safe session boundary; validated repositories/services/routes; transactional mutations; pagination; consistent errors; owner-only APIs.

**Security outputs:** CSRF/origin controls, parameterized queries, XSS-safe rendering, rate limits for auth/sensitive actions, noindex/no-follow admin metadata, private no-store responses, public projection allowlist.

**UX outputs:** six-workspace shell, stable query tabs, responsive navigation, domain forms, loading/empty/error/success states, Arabic/English foundations.

**Stage 1 acceptance:**
- Anonymous requests cannot read or mutate any admin resource.
- Only the active owner identity can access the admin control plane.
- All listed core records read/write from the real development DB; no mock arrays or hard-coded counters.
- A mutation writes content, revision and audit consistently in one transaction.
- Stale versions return conflict without overwriting newer content.
- Public APIs return only published/public allowlisted fields; drafts/private content never appear.
- Every list endpoint is bounded and paginated.
- All primary forms validate server-side and preserve input on failure.
- Direct URL/tab navigation, browser history and mobile layouts work.
- Typecheck/build/unit/integration/E2E checks pass in a recorded environment; no claim until run.

### Stage 2 — Complete platform operations and advanced governance
**Scope:** pages/sections/navigation; secure media lifecycle; complete localization and translation quality; publishing preview and SEO; System route (health, sessions, audit, settings); Visitor Intelligence (analytics integration, event ingestion/verification, visitor sessions, chronological activity timelines, content/interaction analysis and privacy-governed contact identity); advanced security verification, performance and recovery.

**DB outputs:** approved pages/sections/navigation, media metadata and relationships, localized SEO records, typed settings, optional publication event history. Provider-managed sessions remain external unless a minimal indexed view is required.

**Backend outputs:** upload authorization/validation/processing, reference-safe replacement/archive, SEO validation, health probes, provider session list/revoke, typed settings, expanded audit queries.

**Security outputs:** upload abuse tests, object authorization, health detail isolation, session revocation, operational redaction, rate-limit and dependency failure tests, backup/restore drill.

**UX outputs:** complete Pages & Media and Publishing workspaces; separate System layout; diagnostics that distinguish healthy/degraded/unknown; responsive advanced tables; WCAG 2.2 AA evidence.

**Stage 2 acceptance:**
- Media files are stored in an approved private bucket and public delivery is explicit; private docs cannot be fetched anonymously.
- Translation completeness and SEO gaps derive from stored data and validation rules.
- Pages/navigation changes are validated and previewable before publication.
- Publish/unpublish/archive/restore transitions are policy-enforced and audited.
- System endpoints require the strictest server-side owner check and reveal no secrets to browser logs or public health responses.
- Session revocation is verified against the provider; unsupported provider operations are clearly marked unavailable, not simulated.
- Backup restore has been rehearsed and evidence retained.
- Security, accessibility, performance and regression gates pass with recorded evidence.

### Integration and release gate

After both stages: cross-module integration, full regression, migration rehearsal, restore test, threat-informed security review, accessibility review, performance measurement and owner acceptance. Deployment/merge/public-site integration remain separate approvals. No deployment occurs by implication.

## 10. Parallel execution model and dependency controls

Parallel workstreams may start only after Stage 0 contracts are stable:
- A — Runtime, auth boundary and shared API conventions.
- B — Domain/data and provenance.
- C — Core content managers and lifecycle.
- D — Pages, media and localization.
- E — UX, accessibility, security and QA.

Each work item must declare file/schema ownership, dependencies, environment, acceptance criteria and evidence. Shared schema/API changes require one owner and coordinated migration order. No two workers independently modify the same contract or migration. Targeted checks during work; phase-level tests at each work-package boundary; full regression at integration gates.

## 11. Risk register and explicit blockers

| ID | Risk / conflict | Impact | Required resolution |
|---|---|---|---|
| R-01 | Active Vercel deployment coexists with historical Cloudflare ADR/workflow artifacts | Future changes may target the wrong runtime or CI pipeline | Treat Vercel + apps/admin Vite SPA + Node.js Function as the observed active topology; formally supersede the Cloudflare ADR and reconcile branch-specific workflows before runtime changes |
| R-02 | 60 DB rows carry source_reference=github:portfolio, but source commit/manifest hash is not reconciled and no project snapshots were returned | Data loss or duplicate import | Match the exact canonical manifest/source commit and prove a recovery path before any write or import |
| R-03 | Existing API contract uses Bearer JWT while requested target requires secure cookies | Session regression/XSS exposure | Same-origin BFF/provider cookie ADR and migration tests |
| R-04 | Neon object storage is enabled and a private dipep-admin-media bucket exists; no upload/download pipeline or R2 bucket was verified | Media capability may be designed against the wrong provider or assumed complete | ADR-005 must compare Neon Storage and R2, then verify access controls, signed delivery, upload validation and recovery before implementation |
| R-05 | 4 skill-group rows vs 44 canonical skills | Incomplete identity data | Compare payloads and source catalogue before migration |
| R-06 | Profile/education/experience completeness unknown | Missing profile sections | Source-to-DB reconciliation |
| R-07 | Existing generic JSON manager | Operator error and poor HCI | Typed domain forms and schemas |
| R-08 | Query tabs mistakenly treated as security | Unauthorized access | Server-side route/API authz on every request |
| R-09 | Fake health indicators or stale counts | Misleading operations | Probe-backed status and point-in-time query timestamps |
| R-10 | Excessive route/module splitting | Navigation and maintenance overhead | Six workspaces, modular monolith, explicit bounded contexts |
| R-11 | Unbounded lists and all-tabs prefetch | Slow UI and DB load | Pagination, lazy loading, query/index review |
| R-12 | Private content/media leaks through cache, SEO or projections | Confidentiality/reputation harm | Public allowlists, no-store admin, negative tests |
| R-13 | Visitor analytics over-collects personal data, misattributes anonymous identities, or displays fabricated/incomplete events | Privacy, trust and decision-quality harm | ADR-008; data minimization, consent review, pseudonymous IDs, explicit identity linking, retention/deletion controls, real-source status states and event verification |

## 12. Decision records required before implementation

- **ADR-001:** authoritative admin runtime/hosting topology (Vercel vs Cloudflare).
- **ADR-002:** hybrid Gate Hub information architecture, six workspaces + protected System route and stable query tabs.
- **ADR-003:** Neon Auth session boundary and secure cookie/BFF/CSRF design.
- **ADR-004:** canonical content/domain schema and migration strategy.
- **ADR-005:** media storage provider, private bucket, processing and delivery model.
- **ADR-006:** rate-limit storage/edge mechanism and operational policy.
- **ADR-007:** audit retention, health disclosure and session-management capability.
- **ADR-008:** analytics provider, event taxonomy, visitor/session identity boundaries, consent and privacy governance, retention/deletion, data residency and admin access.

ADRs must record PROPOSED/APPROVED/REJECTED status. This plan does not silently approve provider or infrastructure changes.

## 13. Definition of done and evidence policy

A capability is complete only when UI, API, authorization, persistence, validation, audit, localization, responsive behavior and tests meet its acceptance criteria. Use status vocabulary precisely: NOT_STARTED, IN_PROGRESS, BLOCKED, IMPLEMENTED, VERIFIED, INTEGRATED, DEPLOYED, ACCEPTED. These states are not interchangeable.

Never:
- mark a provider healthy without a real probe;
- show hard-coded/demo counts as live metrics;
- report tests passed when they were not run;
- expose secrets, hashes, cookies, tokens or private documents;
- treat robots directives or hidden tabs as access control;
- re-import the current 60 records without provenance and restore verification;
- alter `portfolio`, merge, deploy or promote without separate explicit approval.

## 14. Current authorization and next gate

This revision is a planning/documentation artifact only. It does not authorize source-code changes, database writes/migrations/imports, provider configuration, environment changes, deployment, merge or public-site integration.

**Next action after owner approval:** close Stage 0 read-only investigations and ADRs. Then request explicit Stage 1 implementation authorization naming the branch, DB environment, permitted files/migrations and verification scope. Stop before generating or modifying application source until that approval is recorded.


## 15. Stage 0 read-only evidence update — 2026-12-23

This section records read-only inspection of the current administration branch, GitHub Actions, Vercel and Neon development. It supersedes earlier assumptions only where newer evidence explicitly says so. It does not authorize implementation.

### 15.1 Repository and runtime topology

- Repository default branch is portfolio; the inspected administration branch is feat/admin-vercel-runtime.
- Root package.json and next.config.ts belong to the public Next.js application. The independent administration app is apps/admin, with its own React + Vite package and build configuration.
- apps/admin/vercel.json selects Vite, builds with vite.vercel.config.ts, serves dist and forwards API requests to apps/admin/api/router.ts. The Vercel project reports framework vite.
- The API adapter imports apps/admin/src/worker/index.ts and invokes its fetch handler as a Vercel Node.js Function. Active topology is Vercel + Vite SPA + Node.js Function, not a deployed Cloudflare Worker.
- Historical Cloudflare remnants remain: ADR-0004, Cloudflare-enabled generic Vite config, old admin-ci.yml and the default-branch version of admin-deploy.yml. The administration branch's admin-deploy.yml validates the Vercel SPA. Reconcile branch/default-branch workflow drift before runtime changes.
- Latest inspected Vercel Preview deployment is dpl_7UfZG4KQRNvNUzvAyhurckqYWHkm, READY, source commit 32e68998c2a5cfe0f973010375e0b72aad356733. It is not a production release.

### 15.2 Build and verification evidence

- GitHub Actions run 51126326771 for admin source commit 0c2417b677ca2a2fbe47540de6253e5b67ebec86 completed successfully. Its validate-admin job passed dependency installation, Vercel SPA build and TypeScript typecheck.
- The later 32e6899 deployment commit is documentation-only relative to inspected application source. CI evidence applies to application code at 0c2417b; it is not evidence of browser E2E, security, accessibility, performance or full regression success.
- No dedicated test/e2e directory or test script was found in the inspected admin tree. Browser acceptance and a dedicated automated test suite remain outstanding.

### 15.3 Current application capability boundary

- Current UI shell exposes three sections: Overview, Content and Activity.
- Inspected server routes include health, auth proxy, owner setup, owner identity, overview counts, content list/detail/create/update, publish, archive, revisions, audit and public content projection.
- Full planned Profile, Education, Experience, Skills/Taxonomy, Organizations, Media, Pages/Navigation, Localization, SEO/Publishing queue, Visitor Intelligence and protected System modules are not evidenced as complete end-to-end.
- Content editing still includes generic JSON editing. The current code is a foundation, not the completed Gate Hub product.

### 15.4 Neon development evidence

- Project wandering-poetry-36251011; branch br-orange-cake-bhkl0lsz (development); database neondb.
- Public schema exposes 14 tables, including content, translations, revisions, audit, media, taxonomy, relations, settings, owner accounts, login attempts and owner setup tokens.
- Point-in-time counts: 60 content items, 120 translations, 60 revisions, 1 audit event, 1 admin account, 0 media assets, 0 media translations, 0 taxonomy terms, 0 content-media links, 0 content relations, 0 content-term links and 0 site settings.
- The 60 content items remain draft/private: 9 projects, 17 credentials, 17 labs, 13 research records and 4 skill records. Every row reports source_reference=github:portfolio; all share creation timestamp 2026-12-22T18:07:47.062Z. This narrows provenance but does not establish exact source commit, manifest hash, importer run or backup relationship. Do not re-import or overwrite.
- No project snapshots were returned by Neon snapshots listing. Branch parentage alone is not a verified backup or restore drill.
- Neon object storage reports enabled and a private bucket named dipep-admin-media exists. This corrects the earlier assumption that no object-storage bucket was present. No application upload/download pipeline or end-to-end media authorization has been verified.

### 15.5 Authentication and security evidence

- Neon Auth is provisioned on development; email/password is enabled and public sign-up is disabled.
- Live Auth configuration reports require_email_verification=false and verify_email_on_sign_in=false, while ADR-0005/runbook language describes verification as required. This is a policy/configuration drift requiring an explicit security decision; no Auth setting was changed.
- Inspected requireOwner verifies EdDSA JWT issuer/audience and matches subject/email to an active owner allowlist row. It does not visibly enforce an email-verified claim. Browser client obtains a session token and sends it as a Bearer token to admin APIs. The desired HttpOnly-cookie/BFF/CSRF architecture remains unresolved.
- Trusted origins include the project domain and stable administration branch alias. Do not add origins or alter Auth settings without a reviewed change.
- Vercel seven-day aggregated runtime-error view showed historical groups: application exit code 1 (6 occurrences) and owner-setup database permission error SQLSTATE 42501 (2 occurrences) on older deployments. A 45-minute runtime-log query returned no logs; this is not proof of error-free operation.

### 15.6 Readiness decisions and blockers

| Work item | Evidence-based state | Next safe action |
|---|---|---|
| BASE-001 runtime topology | Observed Vercel topology; legacy Cloudflare records remain | Record ADR-001 resolution and reconcile workflow drift |
| BASE-002 build baseline | Latest app CI build/typecheck passed | Add dedicated tests and run browser acceptance at authorized implementation gate |
| DATA-001 provenance | Partial: source reference and timestamp known | Match exact manifest/source commit and verify revision/import lineage |
| DATA-002 recovery | No project snapshots returned; no restore drill | Establish approved backup and recovery plan before data writes |
| AUTH-001 policy | Email-verification mismatch; Bearer-token design remains | Review ADR-003, JWT claims, session storage, CSRF and recovery controls |
| MEDIA-001 storage | Private Neon bucket exists; pipeline unverified | Compare Neon Storage vs R2 and verify secure upload/download design |
| CMS-001 capability coverage | Three UI sections and partial content API | Define stable contracts and parallel module ownership before implementation |

**Stage 0 status:** partially evidenced; not fully closed. Remaining blockers are explicit. No source code, database rows/schema, credentials, Auth settings, Vercel settings, deployment, merge or portfolio branch was changed by this inspection.
