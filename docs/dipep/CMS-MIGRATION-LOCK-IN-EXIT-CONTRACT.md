# DIPEP — CMS Migration & Lock-in Exit Contract

**Task:** S0-05  
**Scope:** Future portability contract for the public website; no CMS implementation  
**Current source baseline:** `portfolio` at `a2d5b71665fc88e3b69d418a09ea0da4d8e46478`  
**Status:** Proposed architecture contract pending owner review  
**Runtime/database changes:** None

## 1. Objective and non-goals

Define a provider-neutral path from the current static TypeScript content sources to a future managed content system without coupling public routes or page components to a vendor SDK.

This document does not authorize:
- Admin dashboard or CMS screen implementation.
- CRUD endpoints, public registration, or role-management implementation.
- Database schema changes, Neon writes, migrations, or seed operations.
- Replacing current TypeScript data sources.
- Changing public URLs, route slugs, content claims, or production behavior.

The current public site remains the source of truth until a separate Admin & CMS plan is approved after public-site acceptance.

## 2. Current source inventory

| Content family | Current source | Known consumer areas | Contract note |
|---|---|---|---|
| Projects | `data/projects.ts` | Project directory/detail pages, sitemap, project structured data | Preserve slug and repository references |
| Credentials | `data/credentials.ts` | Credentials directory/detail pages, sitemap, credentials JSON-LD | Preserve issuer, dates, verification links and bilingual names/summaries |
| Skills directory | `data/skills-directory.ts` | Arabic and English Skills explorers | Preserve seven stable domain IDs, 44 entries per locale, locale-specific wording and level vocabulary |
| CV skill summary | `app/cv/page.tsx` | CV page | Preserve three curated groups and 32 selected entries; do not auto-expand from directory data |
| Legacy skills | `data/skills.ts` | No code import consumer found in 2026-12-25 repository-wide source scan | Preserve the 81-entry historical catalogue pending owner disposition; do not treat it as the active page source |
| Labs directory | `data/labs-directory.ts`, `data/labs-directory.en.ts` | Arabic and English Labs explorers | Preserve 17 stable IDs and localized safety/workflow/output content |
| Legacy labs | `data/labs.ts` | No code import consumer found in 2026-12-25 repository-wide source scan | Preserve five historical compact records pending owner disposition; do not merge/delete by assumption |
| Research | Existing route/page source | Research listing and details as currently implemented | Inventory exact source and shape before any CMS model is finalized |
| Organizations | Existing organization route/page source | EduNivora institutional profile | Preserve organization identity and repository links; do not infer legal status or metrics |
| Profile / CV | Existing app and content sources | Home, About and CV | Separate identity facts from narrative presentation; owner approval required for factual updates |

The table is an initial map, not a claim that every family already has a normalized schema. Before implementation, inspect all imports, route consumers, sitemap/JSON-LD consumers and media references.

## 3. Provider-neutral content envelope

Any future adapter must expose a stable application-owned envelope independent of a database or CMS vendor:

| Field | Contract |
|---|---|
| `id` | Immutable, provider-neutral identifier; never derived from display title |
| `type` | Controlled content family: profile, project, credential, skill-group, lab, research-item, organization |
| `slug` | Stable public route key; unique within its route family and locale strategy |
| `locale` | Explicit `ar` or `en`; no implicit translation fallback for required public fields |
| `schemaVersion` | Version of the application-owned content contract |
| `status` | `draft`, `review`, `published`, or `archived` |
| `visibility` | `public` or `internal`; internal content must never enter public queries or exports used by the public site |
| `content` | Typed family-specific payload validated at the adapter boundary |
| `attribution` | Optional structured attribution/provenance reference |
| `assets` | Portable asset references, not provider-specific upload objects |
| `createdAt`, `updatedAt` | ISO-8601 timestamps where available; preserve source history during migration |
| `revision` | Monotonic revision or immutable version reference |

This envelope is a target boundary, not a request to rewrite existing data types now. Existing TypeScript interfaces must be inventoried before finalizing the family-specific payloads.

## 4. Required contract invariants

1. **Stable identity:** IDs and public slugs survive provider changes and content exports.
2. **Stable URLs:** existing `/ar/**` and `/en/**` canonical paths remain unchanged unless a separately approved redirect plan exists.
3. **Locale completeness:** Arabic and English are explicit records/fields with validation for required fields. Missing translation must be visible to editors and must not silently substitute the wrong language.
4. **Publication lifecycle:** only `published` and `public` records can be read by the public-site adapter. Draft, review, archived and internal records are excluded by default.
5. **Typed validation:** validate schema version, family payload, locale, slug, status, visibility, attribution and asset references before publication.
6. **Provider isolation:** route components and page components import application-owned repositories/adapters, never provider SDKs or provider-specific query objects.
7. **Deterministic output:** same content revision and locale produce stable page, metadata, sitemap and structured-data output.
8. **Attribution:** issuer, owner, role, dates, status, external verification and project maturity claims preserve their source/provenance.
9. **No secret leakage:** internal notes, credentials, moderation comments and private evidence are never serialized into public payloads, static params, JSON-LD, sitemap or `llms.txt`.
10. **No database dependency in this stage:** public pages continue to render from current static sources.

## 5. Adapter and migration boundary

Future architecture should use a narrow application-owned interface, conceptually:

- `listPublished(type, locale)`
- `getPublishedBySlug(type, slug, locale)`
- `getPublishedRouteKeys(type, locale)`
- `getPublicRevision(type, id, locale)`

The signatures above are illustrative names only; do not implement them until source consumers and current data types are fully mapped.

The adapter must:
- Normalize provider responses into application-owned types.
- Enforce status and visibility filters server-side.
- Validate payloads at the boundary.
- Expose predictable error states and bounded caching/revalidation.
- Avoid exposing provider IDs, credentials, or raw query results to client components.
- Support a static-source adapter so rollback does not require a database restore.

## 6. Export, portability and exit requirements

A future CMS provider is acceptable only if it supports:
- Full export of every content family in a documented, machine-readable format (JSON preferred).
- Preservation of immutable IDs, slugs, locale, publication state, revision metadata, attribution and asset references.
- Media export with original file bytes, MIME type, dimensions, alt text, attribution and stable mapping.
- A documented export/import process that can be tested without provider-specific runtime dependencies.
- API and schema documentation sufficient to reconstruct the application-owned envelope.
- Deletion/retention behavior and data-processing terms appropriate to the content and any personal data.

Exit test:
1. Export all public and internal records with access controls preserved.
2. Validate export against the application-owned schemas.
3. Copy media to a neutral storage target and verify checksums.
4. Import into a replacement adapter/provider or static-source snapshot.
5. Rebuild the site and compare route keys, localized content, canonical metadata, sitemap entries and structured data.
6. Confirm no public URL changes and no private content leakage.
7. Record recovery time, missing fields, manual steps and rollback outcome.

A provider that cannot meet these requirements creates unacceptable lock-in for this platform.

## 7. Media portability contract

Media references should ultimately carry:
- Stable asset ID.
- Portable storage key or URL.
- MIME type and byte size.
- Width/height where applicable.
- Alt text per locale.
- Attribution/licensing metadata where applicable.
- Visibility classification.
- Content revision association and checksum.

Do not couple public content records to a vendor's transient upload URL. Preserve a source manifest and checksum before replacing or deleting any existing asset. Media lifecycle and rollback procedures must be approved before bulk asset migration.

## 8. Security, privacy and access boundaries

- No public self-registration for editorial access.
- Authentication and role authorization are separate controls; UI hiding is not authorization.
- Draft/review/internal content must be protected by server-side authorization and excluded from public caches.
- Public queries use least privilege and only fetch fields required for rendering.
- Secrets remain in server-side environment configuration and never in exported content.
- Audit events should record publication, unpublication, role changes, asset replacement and export operations without unnecessarily copying personal data.
- Retention, deletion and data subject requests must be considered before any personal data enters a CMS.
- Future preview links must be unguessable or access-controlled and must not become indexable public routes.

## 9. Cache and rollback contract

- Published content changes must have an explicit cache invalidation/revalidation strategy.
- A failed publish or invalid payload must not replace the last known-good published revision.
- Rollback must restore a previous content revision without changing the stable public slug.
- Static-source fallback must remain buildable independently of the CMS provider.
- Revalidation failures must be observable without exposing content or secrets.
- Do not introduce ISR/revalidation complexity until the actual content update workflow and deployment model are approved.

## 10. Required pre-implementation discovery

Before selecting a CMS or database design:
1. Map every import and consumer for all current content families.
2. Resolve `labs.ts` versus `labs-directory.ts` ownership and overlap.
3. Inspect research, organization, profile and CV data sources.
4. Inventory assets and their source/attribution/visibility.
5. Confirm required AR/EN fields and fallback policy with the owner.
6. Agree content lifecycle transitions and publication authority.
7. Confirm the future admin requirements from the completed public website, not speculative screens.
8. Compare at least two provider-neutral export/exit paths before selecting a provider.
9. Define a migration rehearsal and measurable rollback criteria.
10. Obtain separate approval for any Neon schema, data, or environment change.

## 11. Change impact and rollback

Documentation-only:
- No application code or current content source changed.
- No package, database, CMS, Vercel, environment, DNS, or production change.
- No public URL or metadata behavior changed.
- Rollback: revert this document-only commit/PR.

## 12. Status

**S0-05: Drafted for review, not accepted.** This contract establishes portability and safety constraints for future planning. It does not authorize Admin/CMS implementation. Final acceptance depends on the S0-04 content-source contract and owner review.


## 13. Current-source reconciliation — 2026-12-24

The source inventory in Section 2 was an initial snapshot and is superseded where it conflicts with the current integration-branch state below:

- **Projects:** `data/projects.ts` contains nine stable project records. Arabic and English detail copy remains in separate route-level maps; CV-selected project copy is also curated in `app/cv/page.tsx`.
- **Credentials:** `data/credentials.ts` contains the active typed bilingual credential records (17 current entries: 9 professional and 8 workshop records). CV consumes the professional badge subset from this source.
- **Skills:** the active bilingual directory is `data/skills-directory.ts` (44 entries per locale, seven domain IDs). `data/skills.ts` is legacy, not the active Skills page source. CV skill groups are a separate curated presentation.
- **Labs:** active Arabic/base records are in `data/labs-directory.ts`; English labels and detailed locale content are in `data/labs-directory.en.ts`. There are 17 stable lab IDs. `data/labs.ts` remains legacy and must not be migrated/deleted by assumption.
- **Research:** `data/research-proposals.ts` contains paired `researchPrograms` and `researchProgramsEnglish` arrays with 13 proposal IDs each. Preserve the proposal status and do not model proposals as completed/published research by default.
- **Organization, Profile, Home and CV:** significant content remains route-local. EduNivora is currently represented in `app/organizations/edunivora/page.tsx`; profile/home narratives and some CV editorial summaries remain in page components.

The detailed source-to-family field map and conceptual revision model are now drafted in `CMS-CONTENT-MODEL-AND-MIGRATION-MAP.md`. That draft is not a final schema or implementation authorization.

## 14. Updated pre-implementation discovery gates

The initial discovery tasks in Section 10 are partially completed. Before any CMS/database implementation, the remaining gates are:

1. Complete a repository-wide import/reference scan for legacy files and every locale-specific content map.
2. Complete claim-level provenance for Home, About, CV, projects, research and EduNivora.
3. Inventory all media source, attribution/licence, alt text, checksum and public/internal visibility.
4. Obtain owner approval for factual records, project descriptions, organizational claims and publication boundaries.
5. Approve the application-owned typed family contracts and schema versioning approach.
6. Approve editorial roles, lifecycle transitions, bilingual publication rules, audit retention and rollback ownership.
7. Compare provider-neutral database/CMS options and export paths; select no provider until requirements and cost are approved.
8. Separately authorize database provisioning, migrations, secrets, environment changes and any production reader cutover.

No PostgreSQL schema, CMS screen, CRUD API, database connection or data migration has been created by this reconciliation. The public TypeScript sources remain authoritative until public-site acceptance and a separate Admin & CMS approval.


### 2.1 Source-map reconciliation — 2026-12-25

The current integration source scan found no TypeScript/JavaScript import consumer for either legacy module. The active Skills and Labs sources are the directory modules listed above. The CV has its own three-group, 32-entry selection. This is a source-map correction only; the CMS model and exit contract remain drafts pending owner review and public-site acceptance.
