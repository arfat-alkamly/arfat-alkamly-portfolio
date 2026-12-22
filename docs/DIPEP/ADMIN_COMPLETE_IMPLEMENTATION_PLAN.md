# DIPEP Complete Administration Engineering Plan

**Document type:** Owner-approved implementation plan and execution baseline  
**Version:** 1.0  
**Date:** 2026-12-22  
**Status:** Planning approved; implementation NOT authorized by this document  
**Target branch:** `feat/admin-vercel-runtime`  
**Protected public branch:** `portfolio` — no changes authorized  
**Database baseline:** Neon project `wandering-poetry-36251011`, branch `br-orange-cake-bhkl0lsz` (`development`), database `neondb`

## 1. Approval and change boundary

The owner approved the Complete scope, Premium SaaS visual direction, and controlled parallel execution. This approval authorizes documentation updates only at this stage.

This document does **not** authorize:
- Application source-code changes.
- Database schema/data changes, imports, deletes, migrations, or credential changes.
- Vercel, Cloudflare, Neon, GitHub Actions, domain, environment-variable, or deployment-setting changes.
- Merging, promoting, or deploying any build.
- Changes to the public `portfolio` branch.

Any implementation work requires a separate, explicit approval identifying the permitted workstream and environment. Production/public integration requires its own separate approval.

## 2. Product objective

Evolve DIPEP from a limited owner administration interface into a complete private control plane for the professional identity platform. The owner must be able to manage the approved professional identity, content, media, localization, publication lifecycle, and operational records without routine source-code edits.

The system remains a single-owner platform initially. No public registration, multi-tenancy, payments, or unrelated SaaS scope is introduced.

## 3. Verified baseline and evidence limits

### 3.1 Repository and runtime observations

- Repository: `arfat-alkamly/arfat-alkamly-portfolio`.
- Administration branch inspected: `feat/admin-vercel-runtime`.
- Latest known admin source commit during this inspection: `0c2417b677ca2a2fbe47540de6253e5b67ebec86`.
- Public branch inspected: `portfolio`, observed head `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`. No write was made to it.
- Vercel administration deployment inspected: `dpl_8enNvJwaAfKYAQmT9fPYbf6ikwkB`, reported READY and Preview, not Production.
- Existing implementation uses a React/Vite administration client, a Worker/API layer and Neon-backed services. The current hosting/deployment arrangement must be reconciled with older architecture documents before any runtime decision.
- Source inspection found an administration shell with overview, content and activity areas. The content manager provides a generic content workflow; not every registered content type has a dedicated domain-specific form.
- Existing source and API contracts describe owner-protected content operations and a public content projection. Media, taxonomy, relations and settings capabilities are not yet established as complete end-to-end workflows.
- No test suite, typecheck, production build, browser E2E or end-user acceptance test was executed as part of this documentation-only inspection. No runtime pass is claimed.

### 3.2 Neon development database observations

Read-only inspection targeted Neon project `wandering-poetry-36251011`, branch `br-orange-cake-bhkl0lsz`, database `neondb`.

Observed row counts at inspection time:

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

The 60 content rows were observed as 9 projects, 17 credentials, 17 labs, 13 research records and 4 skill-group records. The inspected records were in draft/private visibility states. Counts are a point-in-time observation and must be re-queried before any data operation.

**Important reconciliation finding:** historical execution-register entries dated 2026-12-19 (especially 26.16, 26.23–26.25) state that no manifest/import had run and that the pre-import snapshot held empty content tables. The current development database now contains 60 content rows. The history and current state are not mutually consistent. Do not infer the exact import actor, timestamp, source hash, idempotency status or media completeness from row counts alone. Before a future import or repair, reconcile audit-event details, revision provenance, source manifest/hash, unique keys and the snapshot branch. Never re-import blindly.

The `pre-content-import-snapshot` branch (`br-purple-queen-bhbgr442`) could not be inspected successfully during this pass. Its contents, restore usability and exact relationship to the current development branch remain **unverified**. Do not overwrite or delete it.

The default Neon `main` branch was observed without the application CMS tables during the prior inspection; this plan treats development as the active admin database target and does not authorize changing main.

### 3.3 Data completeness gap

The canonical source inventory previously recorded 9 projects, 17 credentials, 44 individual skills, 17 labs, 13 research records, plus profile/education/experience records. The current DB has 4 skill-group records rather than 44 individual skill rows. It is not yet established whether the 44 skills are fully represented inside those group payloads. Profile, education and experience rows were not included in the 60-row distribution reported above. These are reconciliation tasks, not permission to import immediately.

Media source references and remote credential documents were previously catalogued, but the media tables are empty. A media inventory and verified storage destination are prerequisites to claiming media management complete.

### 3.4 Environment and deployment constraints

- Vercel project metadata and a READY Preview deployment were inspected.
- Preview SSO protection was previously observed. Do not disable it as a shortcut.
- Neon Auth, same-origin auth proxy and Vercel routing exist in the current implementation history. Login/session behavior must be regression-tested before expanding admin features.
- R2 was previously reported as not enabled at account level; no usable object-storage bucket has been verified. Do not assume R2 is ready or provision another provider without an approved decision.
- No secrets, passwords, session tokens, connection strings or private credential material belong in these documents.

## 4. Target information architecture

The administration navigation should be organized into the following product areas. A menu item is not considered implemented until its UI, API, authorization, persistence, validation, audit behavior and tests work end-to-end.

### A. Overview
- Dashboard metrics sourced from database queries.
- Draft/review/published/archived summaries.
- Recent activity and pending review.
- Data-quality and translation-completeness alerts.
- Operational health only where a real telemetry source exists.

### B. Content management
- Projects and products.
- Credentials and certificates.
- Skills, skill groups and technologies.
- Labs and technical demonstrations.
- Research and publications.
- Education and academic history.
- Professional experience and leadership.
- Achievements, contributions and memberships.
- Organizations, partnerships and initiatives.
- Services and approved professional offerings.

### C. Professional identity
- Profile and biography.
- Professional headline and focus areas.
- Career direction and approved narrative.
- CV/resume versions and export settings.
- Public links and contact channels.
- Public profile sections and featured content.

### D. Media library
- Image/document upload and metadata.
- Safe preview, replacement and reuse.
- Alt text and localized descriptions.
- Ownership, access classification and references.
- File validation, size limits, safe storage keys and deletion rules.
- Integrity metadata/checksum where useful.
- No public exposure of private documents by default.

### E. Site management
- Page and section composition where supported by the public renderer.
- Navigation and featured-section ordering.
- Arabic/English localization management.
- SEO metadata, canonical/hreflang and social previews.
- Public visibility and indexing controls.
- Site-wide settings with typed validation and audit.

### F. Editorial workflow
- Draft, review, publish, unpublish, archive and restore.
- Preview before publication.
- Version history and safe rollback.
- Translation completeness checks.
- Optional scheduling only if implemented and tested end-to-end.

### G. Governance and operations
- Owner account and session management.
- Audit log and security events.
- System configuration and feature flags.
- Backup status and restore runbooks.
- Operational diagnostics with secret redaction.
- Future role support only if explicitly approved; initial policy remains single owner.

## 5. Target architecture and non-negotiable rules

Retain a modular monolith unless measured evidence demonstrates a need to change. Establish explicit modules and dependency direction:

1. Presentation: dashboard shell, domain screens, reusable accessible components.
2. Application: commands/queries, use cases, validation and orchestration.
3. Domain: entities, lifecycle invariants, visibility rules and policies.
4. Infrastructure: Neon/PostgreSQL repositories, object storage adapter, authentication provider, audit, telemetry.
5. API boundary: authenticated, authorized, schema-validated endpoints with stable error contracts.

Architecture rules:
- Every protected operation enforces authorization server-side; UI hiding is not security.
- Public projection returns only published, public, locale-complete allowlisted fields.
- Draft/private records and private media are never exposed through public APIs.
- All mutations validate input and record attributable audit/revision history where appropriate.
- Database writes use transactions for coupled content/revision/audit operations.
- Destructive operations require confirmation and documented recovery behavior.
- Secrets and personal authentication data are never logged or committed.
- Schema changes are migration-based, reviewed, reversible where practical, and tested on an isolated branch first.
- Do not add dependencies or infrastructure before an ADR and owner approval where required.
- Preserve existing URLs, public design and content claims unless separately approved.

## 6. Execution phases and deliverables

### Phase 0 — Baseline reconciliation and implementation readiness
Deliverables:
- Current repository/module/route/API inventory.
- Runtime and deployment topology decision record.
- Database schema and data provenance report.
- Import reconciliation and media inventory.
- Test/build baseline and known failure register.
- Approved module ownership and integration contracts.

Exit gate: all material unknowns affecting schema, runtime, storage, auth or data migration are either resolved or explicitly accepted as blockers.

### Phase 1 — Domain model and API contracts
Deliverables:
- Content taxonomy and canonical entity definitions.
- Typed schemas for every content type.
- Localization and slug rules.
- Visibility/lifecycle invariants.
- Relationship model (skills ↔ projects, credentials ↔ skills, media ↔ content, etc.).
- API request/response/error contracts.
- Data mapping and provenance specification.

Exit gate: model review complete; no migration is applied before owner approval of the proposed schema changes.

### Phase 2 — Data reconciliation and safe migration/import
Deliverables:
- Source inventory versus DB comparison.
- Skill-level reconciliation (44 source skills versus 4 DB group rows).
- Profile/education/experience reconciliation.
- Translation completeness report.
- Media references and storage mapping.
- Duplicate/idempotency and rollback plan.
- Import preview artifact with source hash and row-level diff.

Exit gate: owner approves a specific import/migration plan. No import during the present documentation authorization.

### Phase 3 — CMS domain managers
Deliverables:
- Dedicated forms and list/detail views per domain.
- CRUD/archive/restore as permitted by policy.
- Search, filtering, sorting and pagination.
- Server-side validation and useful errors.
- Draft/review/publish controls.
- Audit and revision history.
- Empty/loading/error/success states.

Exit gate: every registered content type has an end-to-end workflow and tests; no generic JSON editor as the only user-facing method for ordinary content authoring.

### Phase 4 — Media platform
Deliverables:
- Approved storage-provider ADR.
- Private upload/download authorization.
- MIME/content inspection, allowlists and size limits.
- Safe object keys, metadata and alt text.
- Preview/replace/reuse workflows.
- Media-to-content relations and safe orphan handling.
- Storage access and backup/recovery procedure.

Exit gate: upload, retrieval, replacement, permission denial, invalid-file rejection and deletion/retention tests pass. Storage provisioning requires separate approval.

### Phase 5 — Identity and site configuration
Deliverables:
- Profile, biography, CV, education and experience managers.
- Organization/partnership/achievement managers.
- Page/section/navigation controls supported by the renderer.
- Bilingual content and translation coverage indicators.
- SEO/social metadata management.
- Validated site settings and audit.

Exit gate: changes preview correctly in both locales; no private fields leak to public output.

### Phase 6 — Editorial workflow and versioning
Deliverables:
- Explicit lifecycle state machine.
- Preview and publication confirmation.
- Version diff and restore.
- Archive/restore behavior.
- Optional scheduled publication only with reliable scheduling infrastructure.

Exit gate: transition permissions and public projection tests prove drafts and private content remain private.

### Phase 7 — Premium SaaS experience
Deliverables:
- Responsive dashboard shell and coherent sidebar.
- Overview cards and data visualizations from real sources.
- Domain-specific tables/forms.
- Global search and filters.
- Notification/feedback patterns.
- Accessible keyboard/focus behavior.
- Arabic RTL and English LTR layouts.

Design direction: premium, restrained, professional; consistent spacing, typography, hierarchy, accessible contrast, clear states and no decorative metrics. Avoid over-designed admin screens that slow routine work.

Exit gate: responsive and accessibility review across agreed viewport sizes; no placeholder controls.

### Phase 8 — Security and operational readiness
Deliverables:
- Threat model and security acceptance matrix.
- Auth/session regression suite.
- Authorization negative tests for every API.
- CSRF/XSS/SQLi/SSRF/upload threat checks as applicable.
- Rate limiting and secret redaction.
- Dependency and secret scanning.
- Backup/restore runbook and verified recovery test.
- Error monitoring and health diagnostics.

References: OWASP ASVS 5.0.0, WCAG 2.2 AA, ISO 9241-210 and ISO/IEC 25010 as engineering references, not claims of certification.

Exit gate: no unresolved critical/high security or data-integrity finding; restore and access-control evidence recorded.

### Phase 9 — Integration, regression and release readiness
Deliverables:
- Integrated build and typecheck.
- Unit, API/integration and E2E test reports.
- Data reconciliation report.
- Localization, accessibility and responsive results.
- Security and performance reports.
- Deployment/rollback plan for an isolated preview.
- Owner acceptance checklist.

Exit gate: all release-blocking criteria pass. Any deployment requires separate explicit approval. Public-branch integration is a distinct future authorization.

## 7. Parallel workstream plan

Parallel work is permitted only after shared contracts and dependency boundaries are agreed.

| Workstream | Scope | Dependencies | Primary outputs |
|---|---|---|---|
| A — Domain/content | Content types, schemas, forms, CRUD | Phase 0–1 contracts | Domain managers and API contracts |
| B — Media | Storage adapter, upload, library, relations | Storage ADR, media model | Secure media workflows |
| C — UI/UX | Premium shell, navigation, forms, dashboard | Information architecture and API contracts | Accessible responsive UI |
| D — Security/QA | Threat model, auth, authorization, tests | Stable API/auth boundaries | Security controls and test evidence |
| E — Integration/architecture | Contracts, branch coordination, integration | All workstream interfaces | Integrated builds and decisions |

Coordination rules:
- One owner for each shared contract and migration.
- No two workstreams edit the same migration, schema contract or central router concurrently.
- UI work may use typed mock fixtures only in development/test contexts; production metrics must never be fabricated.
- Media work is blocked until storage provider and access model are approved.
- Public integration is excluded from these workstreams until separately authorized.
- Integration happens at the end of each completed unit and at phase gates, with targeted tests during development and full regression at integration gates.

## 8. Task register

Status vocabulary: `NOT_STARTED`, `READY`, `IN_PROGRESS`, `BLOCKED`, `IMPLEMENTED_UNVERIFIED`, `VERIFIED`, `ACCEPTED`. Current statuses below describe planning only.

| ID | Task | Priority | Dependency | Initial status |
|---|---|---|---|---|
| DIPEP-BASE-001 | Reconcile runtime/hosting topology and architecture docs | P0 | None | READY |
| DIPEP-BASE-002 | Capture reproducible build/typecheck/test baseline | P0 | BASE-001 | NOT_STARTED |
| DIPEP-BASE-003 | Inventory all routes, APIs, schemas and modules | P0 | None | IN_PROGRESS |
| DIPEP-DATA-001 | Reconcile 60 DB rows against canonical source manifest | P0 | BASE-003 | BLOCKED pending provenance |
| DIPEP-DATA-002 | Inspect import audit/revision provenance and source hash | P0 | DATA-001 | BLOCKED pending snapshot access |
| DIPEP-DATA-003 | Reconcile 44 skills against 4 skill-group records | P1 | DATA-001 | READY |
| DIPEP-DATA-004 | Reconcile profile, education and experience records | P1 | DATA-001 | READY |
| DIPEP-DATA-005 | Produce translation completeness report | P1 | DATA-001 | READY |
| DIPEP-MEDIA-001 | Inventory media references and binary assets | P1 | BASE-003 | READY |
| DIPEP-MEDIA-002 | Decide storage provider and access model | P0 | MEDIA-001, ADR | BLOCKED pending approval |
| DIPEP-CMS-001 | Define typed domain schemas and API contracts | P0 | BASE-001, BASE-003 | READY |
| DIPEP-CMS-002 | Implement dedicated managers for all content types | P1 | CMS-001 | NOT_STARTED |
| DIPEP-CMS-003 | Implement taxonomy and content relationships | P1 | CMS-001 | NOT_STARTED |
| DIPEP-ID-001 | Implement profile/CV/education/experience managers | P1 | CMS-001, DATA-004 | NOT_STARTED |
| DIPEP-SITE-001 | Define site pages/sections/navigation controls | P2 | CMS-001, renderer review | NOT_STARTED |
| DIPEP-I18N-001 | Complete bilingual editing and coverage indicators | P1 | CMS-001 | NOT_STARTED |
| DIPEP-SEO-001 | Add validated SEO/social metadata management | P2 | SITE-001 | NOT_STARTED |
| DIPEP-WF-001 | Complete lifecycle, preview and version restore | P1 | CMS-001 | NOT_STARTED |
| DIPEP-UI-001 | Build Premium SaaS shell and responsive navigation | P1 | IA/API contracts | NOT_STARTED |
| DIPEP-UI-002 | Build dashboard metrics from verified data | P1 | BASELINE DB queries | NOT_STARTED |
| DIPEP-SEC-001 | Auth/session and server-side authorization regression | P0 | BASE-001 | READY |
| DIPEP-SEC-002 | Threat model and security verification matrix | P0 | BASE-001 | READY |
| DIPEP-OPS-001 | Backup/restore capability and runbook verification | P0 | Provider review | BLOCKED pending access |
| DIPEP-QA-001 | Unit/API/integration/E2E test strategy and gates | P0 | BASE-002, CMS-001 | READY |
| DIPEP-INT-001 | Integrated acceptance and preview release report | P0 | All applicable tasks | NOT_STARTED |
| DIPEP-PUB-001 | Public-site CMS integration | P0 | All release gates | OUT_OF_SCOPE pending separate approval |

## 9. Risk register

| Risk | Impact | Mitigation / required evidence | Status |
|---|---|---|---|
| Historical register conflicts with current DB counts | Duplicate or corrupt import | Reconcile audit/revisions/source hash and snapshot before writes | OPEN |
| Snapshot branch cannot currently be inspected | Recovery uncertainty | Verify branch metadata, endpoint and restore procedure before migration | OPEN |
| Skill source has 44 items but DB reports 4 groups | Incomplete skills UI/content | Compare nested payloads with canonical catalogue | OPEN |
| Media tables empty and R2 unavailable/unverified | No reliable media workflow | Storage ADR and approved provider before implementation | OPEN |
| Runtime topology differs across documents | Wrong deployment architecture | Runtime/hosting ADR; verify actual deployed request path | OPEN |
| Auth proxy/session regressions | Admin lockout or session exposure | Preserve auth code until dedicated regression suite passes | OPEN |
| Generic content editor only | Poor usability and malformed data | Typed schemas and domain-specific forms | OPEN |
| Public/private projection leak | Confidential data exposure | Allowlist tests and negative API tests | OPEN |
| No executed test baseline in this inspection | Unknown quality state | Reproducible build/typecheck/test report | OPEN |
| Preview SSO friction | Inaccessible QA environment | Keep protection; configure approved access path | OPEN |
| Parallel changes conflict on shared files | Integration defects | Ownership matrix, API contracts and serialized migrations | OPEN |
| Accidental production/public modification | Public outage or unauthorized release | Branch restrictions and separate approval gates | CONTROLLED |

## 10. Dependency and decision register

The following decisions must be documented before dependent implementation:

| Decision ID | Decision required | Blocks |
|---|---|---|
| ADR-001 | Canonical admin runtime and hosting topology | CI/deployment and server integration |
| ADR-002 | Neon schema ownership, migration tool and runtime role boundaries | DB changes |
| ADR-003 | Object storage provider, private/public access and cost | Media implementation |
| ADR-004 | Authentication/session model and origin/proxy topology | Auth changes |
| ADR-005 | Canonical content taxonomy and relationships | CMS forms and migrations |
| ADR-006 | Localization fallback, required locales and slug policy | Bilingual workflows |
| ADR-007 | Publication preview/cache/revalidation contract | Editorial workflow and public API |
| ADR-008 | Backup, restore, retention and recovery objectives | Operational acceptance |
| ADR-009 | Observability and privacy-safe log retention | Dashboard health/alerts |
| ADR-010 | Preview/production promotion and approval policy | Release workflow |

No decision is assumed approved merely because a provider or package already exists in the repository.

## 11. Acceptance criteria

### Functional
- Every approved content type has dedicated list, detail, create and edit workflows.
- Archive/restore and delete behavior follow documented retention policy.
- Search, filters, sorting and pagination work against real data.
- All dashboard metrics are database-derived or clearly marked unavailable.
- Arabic and English editing is supported with completeness indicators.
- Media can be uploaded, previewed, replaced and safely associated after storage approval.
- Profile, CV, education, experience, achievements, organizations and links can be managed.
- Page/section/SEO controls only expose capabilities supported by the public renderer.
- Draft/review/published/archived lifecycle is enforced server-side.
- Version history and restore work without corrupting audit history.

### Security and privacy
- No public registration.
- Every protected endpoint checks owner authorization server-side.
- Public endpoints expose only published/public/locale-complete allowlisted content.
- Private media is inaccessible without authorization.
- No secrets, passwords, tokens or sensitive payloads appear in logs or repository.
- Invalid uploads and unauthorized state transitions are rejected.
- Security findings are tracked and blocking issues resolved before release.

### Quality and usability
- Typecheck, lint, production build and agreed automated suites pass.
- Responsive behavior verified on mobile, tablet and desktop.
- Keyboard and screen-reader checks cover core workflows.
- WCAG 2.2 AA criteria are tested where applicable; exceptions documented.
- No placeholder controls or fabricated metrics.
- Empty, loading, error, success and permission-denied states are usable.
- Performance claims are backed by reproducible measurements.

### Data integrity and operations
- Source-to-database reconciliation is complete and repeatable.
- Import is idempotent and has a tested recovery plan.
- Migrations are reviewed and tested on isolated branches.
- Backup restoration is demonstrated, not merely configured.
- Audit/revision history is preserved.
- No public deployment or branch merge occurs without separate approval.

## 12. Quality gates and evidence

Each phase uses four stages: **Planning → Design → Execution → Experiment/Test**.

- Targeted tests are run after a complete unit/workstream.
- Full integration/regression runs at phase integration gates, not after every tiny edit.
- A task is not `VERIFIED` without reproducible evidence.
- Evidence record must include task ID, commit, environment, command/test case, timestamp, result, logs/report reference, reviewer and unresolved issues.
- `IMPLEMENTED_UNVERIFIED` must not be represented as complete.
- Critical security/data-integrity/privacy failures block acceptance regardless of weighted quality score.

## 13. Explicit non-goals for this approval

- No code changes.
- No schema or data changes.
- No import or re-import.
- No storage provisioning.
- No authentication changes.
- No environment or deployment changes.
- No merge or public-site integration.
- No claims that the complete platform is implemented or tested.

## 14. Immediate next sequence (requires separate implementation authorization)

1. Resolve BASE-001 and BASE-002: hosting/runtime and reproducible technical baseline.
2. Resolve DATA-001/DATA-002: current DB provenance and snapshot access.
3. Complete DATA-003 through DATA-005: content completeness.
4. Approve ADR-001 through ADR-005.
5. Approve the first bounded implementation workstream and its environment.
6. Implement and verify one complete domain slice before expanding parallel execution.

**Current program status:** Plan documented. Implementation remains not started under this approval. Public branch `portfolio` remains protected.
