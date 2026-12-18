# DIPEP — Functional and Non-Functional Requirements

**Document ID:** DIPEP-P1-001-D  
**Phase:** 1 — Architecture & Product Specification  
**Status:** IMPLEMENTED — owner review pending  
**Baseline:** public production branch `portfolio` at `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`  
**Related specifications:** product vision (P1-001-A), public/owner journeys (P1-001-B), content taxonomy and visibility (P1-001-C)

## 1. Purpose and authority

This document assigns stable, testable requirement identifiers to the future Digital Identity Platform and its independent owner-only administration application. It is based on the inspected public repository and the Phase 1 planning artifacts.

The Master Plan remains authoritative. These requirements elaborate its scope and do not reduce any requirement, select an infrastructure provider, authorize application implementation, provision resources, create credentials, change production configuration, merge code or deploy. Gate C is still required before implementation.

Priority meanings:
- **MUST:** required for the approved initial platform scope.
- **SHOULD:** strongly expected; may be sequenced after launch only through documented scope control.
- **COULD:** optional capability requiring owner approval and a justified use case.
- **TBD:** measurable target or policy still requires an owner decision/ADR; it is not permission to guess.

## 2. Actors and authorization model

| Actor ID | Actor | Capabilities |
|---|---|---|
| ACT-PUB | Public visitor | Read only published, PUBLIC projections; no private API access |
| ACT-OWN | Platform owner / initial administrator | Full authorized content and platform management |
| ACT-SYS | Platform/system process | Narrow, service-specific operations with explicit credentials and auditability |
| ACT-EXT | External provider | Supplies a bounded service capability; never becomes the product authorization authority |

The initial administration model is single-owner and has no public registration. Additional human roles are not part of the first-release assumption; adding editors/reviewers requires an explicit owner decision and a permission model.

## 3. Functional requirements

### 3.1 Identity and public presentation

| ID | Priority | Requirement | Acceptance evidence / phase |
|---|---|---|---|
| FR-ID-001 | MUST | The platform shall present one coherent professional identity with owner-approved biography, academic path, professional direction and public contact channels. | Public content inventory and owner review; P3/P7 |
| FR-ID-002 | MUST | The platform shall provide Arabic and English public experiences with correct RTL/LTR semantics and navigation. | Locale matrix and bilingual journey tests; P7/P8 |
| FR-ID-003 | MUST | Public identity fields shall be explicitly allowlisted; private editorial notes and sensitive data shall never enter public projections. | API contract and negative privacy tests; P5/P7 |
| FR-ID-004 | MUST | The owner shall be able to edit approved identity/profile content through the private administration workflow after CMS release. | Owner CRUD and publication acceptance; P6 |

### 3.2 Administration access and dashboard

| ID | Priority | Requirement | Acceptance evidence / phase |
|---|---|---|---|
| FR-ADM-001 | MUST | The administration application shall be a separately built and deployed application, independent of the public website frontend and its hosting runtime. | Repository, build and deployment architecture review; P2/P11 |
| FR-ADM-002 | MUST | Only the authorized owner shall access administrative pages and APIs; authorization shall be enforced server-side for every protected operation. | Positive and negative authorization tests; P5 |
| FR-ADM-003 | MUST | The administration shall provide secure sign-in, session lifecycle, sign-out, expiry and revocation. | Auth/session tests and security evidence; P5 |
| FR-ADM-004 | MUST | Public registration shall be disabled. | Route/API negative tests; P5 |
| FR-ADM-005 | MUST | The dashboard shall show content inventory counts derived from authoritative persisted records and label their lifecycle states. | Database-backed count reconciliation; P6 |
| FR-ADM-006 | MUST | Unavailable or unconnected integrations shall be displayed as not connected/not measured, not as zero, healthy or successful. | Dashboard source-to-widget audit; P6/P9 |
| FR-ADM-007 | SHOULD | The dashboard shall summarize recent content changes, owner actions and pending editorial work. | Audit/event-backed dashboard acceptance; P6 |
| FR-ADM-008 | SHOULD | The owner shall be able to search, filter, sort and paginate content inventories. | Module interaction and query tests; P6 |

### 3.3 Content management and lifecycle

| ID | Priority | Requirement | Acceptance evidence / phase |
|---|---|---|---|
| FR-CMS-001 | MUST | The owner shall be able to create, read, update and archive supported content records through authenticated APIs and the administration UI. | CRUD and persistence tests per content family; P6 |
| FR-CMS-002 | MUST | Saving or editing a record shall not publish it implicitly. | Draft-isolation and public API negative tests; P6/P7 |
| FR-CMS-003 | MUST | The owner shall be able to preview a record in its intended public presentation before publication. | Preview parity and private-access tests; P6 |
| FR-CMS-004 | MUST | Publication shall require explicit owner action, validation, visibility eligibility and an audit event. | Publication workflow tests; P6 |
| FR-CMS-005 | MUST | Unpublish/archive operations shall remove public eligibility and follow an explicit cache, sitemap and URL propagation policy. | API, cache and indexing regression tests; P7/P10 |
| FR-CMS-006 | MUST | The platform shall preserve stable content identifiers/slugs and existing public URLs where feasible; breaking changes require redirects and approval. | URL compatibility and redirect tests; P7 |
| FR-CMS-007 | MUST | Content records shall carry ownership/source provenance and evidence references appropriate to their type. | Content integrity review; P3/P6 |
| FR-CMS-008 | MUST | The platform shall distinguish idea, proposal, ongoing work, completed work, credential type and other domain-specific status semantics without inflating claims. | Domain validation and content review; P3/P6 |
| FR-CMS-009 | SHOULD | The platform shall preserve revision history for meaningful content changes and support controlled recovery without erasing audit history. | Revision/restore tests; P6 |
| FR-CMS-010 | SHOULD | Concurrent edits shall detect stale versions and prevent silent overwrites. | Conflict and concurrency tests; P6 |
| FR-CMS-011 | COULD | Scheduled publication may be supported only after timezone, queue, cancellation and failure semantics are approved. | Scheduling ADR and integration tests; P6/P9 |

### 3.4 Managed content domains

| ID | Priority | Requirement | Acceptance evidence / phase |
|---|---|---|---|
| FR-DOM-001 | MUST | Identity/profile management shall support owner-approved biography, education, experience, professional focus and public contact links. | Field-level CRUD and locale tests; P6 |
| FR-DOM-002 | MUST | Project management shall support category, title, localized descriptions, technologies, contribution, ownership, lifecycle, visibility, media and approved external links. | Project CRUD and public projection tests; P6/P7 |
| FR-DOM-003 | MUST | Credential management shall distinguish professional credentials, courses, workshops and participation; issuer, holder, date, evidence and verification links shall remain accurate. | Credential CRUD and evidence review; P6 |
| FR-DOM-004 | MUST | Skills management shall support categories, localized labels/descriptions, ordering and evidence/proficiency context where claimed. | Skills CRUD and CV mapping review; P6 |
| FR-DOM-005 | MUST | Research management shall support ideas/proposals/papers/publications, abstracts, authorship, status, references and attachments without misrepresenting publication state. | Research CRUD and authorship/status tests; P6 |
| FR-DOM-006 | MUST | Laboratory management shall support objectives, safe scope, environment summaries, tools, status and publishable reports while excluding restricted operational data. | Lab CRUD and safety/privacy review; P6 |
| FR-DOM-007 | MUST | Organization management shall keep external organization identity separate from the owner's personal identity and represent founder/contributor relationships explicitly. | Ownership relationship tests; P3/P6 |
| FR-DOM-008 | MUST | The system shall support additional content families required by the approved Master Plan through documented extension contracts, not hard-coded assumptions that block future content. | Architecture and extension review; P2/P6 |

### 3.5 Localization, media and evidence

| ID | Priority | Requirement | Acceptance evidence / phase |
|---|---|---|---|
| FR-LOC-001 | MUST | Content records shall support Arabic and English values for fields designated as localized. | Schema and locale completeness tests; P3/P6 |
| FR-LOC-002 | MUST | The system shall track missing/partial translations and apply only an explicitly approved fallback policy. | Locale state and fallback tests; P3/P7 |
| FR-MED-001 | MUST | Authorized owners shall be able to upload and manage supported media after a storage provider and delivery model are approved. | Upload, storage and authorization tests; P4/P6 |
| FR-MED-002 | MUST | Media ingestion shall validate actual file content, MIME/signature, extension, size and applicable dimensions; unsafe or unsupported files shall be rejected. | Malicious/invalid file tests; P6/P9 |
| FR-MED-003 | MUST | Media shall have ownership, visibility, alt text/caption, source/rights where applicable and explicit content references. | Metadata and reference-integrity tests; P6 |
| FR-MED-004 | MUST | Replacing or deleting referenced media shall not silently break public content; deletion requires reference checks and approved recovery behavior. | Reference and deletion tests; P6 |
| FR-MED-005 | MUST | Private media and originals shall not be exposed through public URLs, metadata, caches or logs. | Access-control and leakage tests; P5/P6/P9 |
| FR-MED-006 | MUST | The AEGIS-TITAN public projection shall exclude internal architecture, features, modules, security mechanisms, operations and restricted evidence. | Owner privacy review and public-leakage tests; P7/P9 |

### 3.6 SEO, analytics and contact

| ID | Priority | Requirement | Acceptance evidence / phase |
|---|---|---|---|
| FR-SEO-001 | MUST | Authorized owners shall manage or approve localized title, description, canonical and social metadata for eligible public routes. | Metadata preview and route tests; P6/P7 |
| FR-SEO-002 | MUST | Sitemap and structured data shall include only eligible published public records and valid locale alternates. | Sitemap/schema validation; P7/P10 |
| FR-SEO-003 | MUST | Indexing status shall be reported only from an authenticated Search Console or equivalent source. | Provider connection and source provenance; P8/P9 |
| FR-ANA-001 | MUST | Analytics widgets shall use an approved, connected measurement source and identify period, freshness and metric definition. | Source reconciliation and privacy review; P8/P9 |
| FR-ANA-002 | MUST | The platform shall not fabricate visitor counts, traffic sources, trends or content-performance figures. | Data provenance audit; P6/P9 |
| FR-CON-001 | MUST | Public contact channels shall be editable only by the owner and validated before publication. | Contact-channel CRUD and output tests; P6 |
| FR-CON-002 | SHOULD | Inbound contact submissions may be managed only if retention, access, deletion, anti-abuse and privacy policies are approved. | Privacy ADR and restricted-access tests; P5/P6 |

### 3.7 Security, audit and infrastructure operations

| ID | Priority | Requirement | Acceptance evidence / phase |
|---|---|---|---|
| FR-SEC-001 | MUST | Sensitive administrative actions shall create tamper-resistant or append-oriented audit events with actor, action, target, time and safe change summary. | Audit integrity and event tests; P5/P6 |
| FR-SEC-002 | MUST | Passwords, session tokens, OAuth secrets, database credentials and private keys shall never be returned to clients or written to application logs. | Secret scanning and log review; P5/P9 |
| FR-SEC-003 | MUST | The system shall provide safe account recovery and session revocation based on an approved threat-informed design. | Recovery/expiry/revocation tests; P5 |
| FR-OPS-001 | MUST | The dashboard shall display database/API/Worker/storage health only from real provider or active health checks. | Health endpoint/provider evidence; P2/P9 |
| FR-OPS-002 | SHOULD | Deployment version, recent deployment outcome and rollback guidance shall be visible to the owner where provider APIs permit. | Provider integration review; P9/P11 |
| FR-OPS-003 | MUST | Backup state shall be reported only from an actual configured backup process; recovery capability shall be tested before claiming recoverability. | Backup/restore evidence; P4/P9 |
| FR-OPS-004 | MUST | Administrative operations shall have documented failure handling, bounded timeouts and safe retry/idempotency behavior where applicable. | API integration and resilience tests; P6/P9 |

## 4. Non-functional requirements

| ID | Quality attribute | Requirement | Verification / target |
|---|---|---|---|
| NFR-SEC-001 | Security | Apply threat-informed controls aligned to OWASP ASVS 5.0.0; exact applicable control profile is defined in the security design. | Traceable ASVS control matrix and security tests; P5/P9 |
| NFR-SEC-002 | Authorization | Enforce deny-by-default, server-side authorization on every private read/write and every object reference. | Positive/negative authorization tests; P5 |
| NFR-SEC-003 | Session safety | Use secure, HttpOnly, appropriately SameSite cookies, CSRF defenses where applicable, expiry, rotation/revocation and origin validation. | Session/CSRF/cookie tests; P5 |
| NFR-SEC-004 | Input/output safety | Validate input at trust boundaries, encode output, prevent injection and avoid disclosing internal errors. | SAST/DAST and negative tests; P5/P9 |
| NFR-SEC-005 | Abuse resistance | Apply rate limits and abuse controls to authentication, recovery, upload and public write endpoints. | Rate-limit and abuse tests; P5/P9 |
| NFR-PRIV-001 | Privacy | Minimize personal data, define purpose/access/retention/deletion, and separate public, owner-private, sensitive and operational data. | Data inventory and privacy review; P1/P5 |
| NFR-PRIV-002 | Data isolation | Drafts, private submissions, restricted evidence and administrative data must not leak through public APIs, cache, search or metadata. | Cross-surface leakage tests; P7/P9 |
| NFR-ACC-001 | Accessibility | Target WCAG 2.2 Level AA for public and administration core journeys. | Manual keyboard/screen-reader/contrast review plus automated checks; P8 |
| NFR-UX-001 | Human-centered design | Apply ISO 9241-210:2019 human-centered design principles throughout user research, interaction design and evaluation. | Journey review and usability evidence; P8 |
| NFR-RESP-001 | Responsive design | Core administration and public journeys shall remain usable at 375px mobile and 1440px desktop, with intermediate layouts handled deliberately. | Viewport regression at 375px and 1440px; P8 |
| NFR-LOC-001 | Localization | Arabic RTL and English LTR shall be consistent across navigation, forms, validation, tables, dates, metadata and mixed-direction content. | Bilingual UI regression; P7/P8 |
| NFR-PERF-001 | Public performance | Target LCP ≤ 2.5s, INP ≤ 200ms and CLS ≤ 0.1 on representative field data where measurement is available. | Field/lab measurements with device/network context; P9 |
| NFR-PERF-002 | Quality score | Target Lighthouse performance/accessibility/SEO/best-practices scores ≥ 90 where applicable; a score does not replace manual review. | Reproducible Lighthouse reports; P9 |
| NFR-REL-001 | Reliability | Failed writes shall not produce ambiguous success; use transactions, idempotency or explicit conflict handling as appropriate. | Fault injection and integration tests; P6/P9 |
| NFR-REL-002 | Recovery | Define backup, restore, rollback and data-reconciliation procedures before production use. | Restore/rollback rehearsal; P4/P11 |
| NFR-DATA-001 | Integrity | Enforce ownership, references, lifecycle and publication invariants at the server/domain boundary, not only in UI forms. | Domain and database constraint tests; P3/P6 |
| NFR-AUD-001 | Auditability | Security and content lifecycle actions shall be attributable and reviewable without logging secrets or unnecessary sensitive payloads. | Audit coverage and redaction review; P5/P6 |
| NFR-MAINT-001 | Maintainability | Keep domain rules independent of UI and provider-specific infrastructure; use bounded modules and explicit contracts consistent with the approved architecture. | Architecture dependency review; P2 |
| NFR-PORT-001 | Portability | Avoid unnecessary lock-in; document Cloudflare runtime constraints, data export and provider exit paths. | ADR and portability review; P2/P4 |
| NFR-OBS-001 | Observability | Provide structured, privacy-safe logs, actionable errors and health signals with correlation identifiers where useful. | Log/health review and fault tests; P2/P9 |
| NFR-COMP-001 | Compatibility | Support the agreed modern browser/device baseline; exact browser versions remain a Phase 1 decision. | Browser compatibility matrix; P8 |
| NFR-TEST-001 | Testability | Every MUST requirement shall map to one or more verification cases and evidence artifacts before release acceptance. | Traceability matrix and test reports; P1/P10 |
| NFR-SEO-001 | Discoverability | Preserve stable public URLs, localized metadata, canonical/hreflang semantics, sitemap and structured data without indexing private content. | Route/SEO regression; P7/P10 |

## 5. Requirements-to-phase allocation

| Phase | Primary requirement groups |
|---|---|
| P1 — Architecture & Product Specification | All requirement definitions, unresolved policies, traceability, ADR criteria |
| P2 — Engineering Foundation | FR-ADM-001, FR-OPS-001 foundations; NFR-MAINT-001, NFR-PORT-001, NFR-OBS-001 |
| P3 — Identity & Content Architecture | FR-ID-001, FR-DOM-001..008, FR-CMS-007/008, NFR-DATA-001 |
| P4 — Database & Storage Foundation | FR-MED-001 foundations, FR-OPS-003, NFR-REL-002 |
| P5 — Authentication & Admin Security | FR-ADM-002..004, FR-SEC-001..003, NFR-SEC-001..005, NFR-PRIV-001, NFR-AUD-001 |
| P6 — Complete CMS Dashboard | FR-CMS-001..004, FR-CMS-009..010, FR-MED-002..005, FR-CON-001, module CRUD, FR-ADM-005..008 |
| P7 — Public Platform Integration | FR-CMS-005/006, FR-ID-002/003, FR-LOC-001/002, FR-SEO-001/002, FR-DOM-006 and FR-MED-006 |
| P8 — UX/UI & Accessibility | NFR-ACC-001, NFR-UX-001, NFR-RESP-001, NFR-LOC-001, FR-SEO-003, FR-ANA-001 |
| P9 — Security, Performance & Reliability | NFR-PERF-001/002, NFR-REL-001, NFR-OBS-001, FR-ANA-002, FR-OPS-001..004 |
| P10 — Integration & Regression | All cross-module, cross-locale, privacy, SEO and public-site regression requirements |
| P11 — Production Readiness | Release evidence, operational readiness, recovery and deployment controls |
| P12 — Continuous Improvement | Ongoing quality, security, content and operational metrics |

## 6. Cross-surface acceptance obligations

For every requirement that changes public or administrative behavior, verification must cover all affected consumers, not only the edited component:

- Arabic and English; RTL and LTR.
- Mobile at 375px, desktop at 1440px and relevant intermediate widths.
- Public routes, detail routes, shared navigation/layout and deep links.
- Projects, credentials, CV, skills, research, labs, organization pages and contact where affected.
- Public API projections, private API denial, metadata, JSON-LD, sitemap, robots and cache behavior.
- Keyboard, focus, semantics, labels, validation, contrast and assistive-technology announcements.
- Authentication/session/authorization, CSRF, rate limits, media access, audit and privacy.
- Build/runtime, CI, deployment, external integrations, rollback and data compatibility.

A missing consumer or unclear impact boundary is a stop condition. Expand the impact analysis or split the change before implementation.

## 7. Unresolved decisions — no silent defaults

| Decision ID | Topic | Required output |
|---|---|---|
| DEC-REQ-001 | Database and ORM | Provider/driver/ORM ADR, runtime compatibility, migration and recovery strategy |
| DEC-REQ-002 | Object storage and media delivery | Provider, public/private delivery, processing, limits, malware scanning and portability ADR |
| DEC-REQ-003 | Cloudflare deployment model | Worker framework/runtime, assets/routes, secrets, environment separation and custom-domain decision |
| DEC-REQ-004 | Admin authentication | Owner identity proof, factors, recovery, session policy, CSRF and emergency revocation |
| DEC-REQ-005 | Analytics and Search Console | Authenticated data source, privacy basis, retention and metric definitions |
| DEC-REQ-006 | Content migration | Canonical source per domain, duplicate reconciliation, validation and rollback plan |
| DEC-REQ-007 | Locale fallback | Required fields, partial translation behavior and metadata rules |
| DEC-REQ-008 | Contact submission handling | Retention, owner access, export/deletion, abuse handling and provider boundaries |
| DEC-REQ-009 | Browser support | Minimum browser/device matrix |
| DEC-REQ-010 | Operational objectives | Availability, RPO/RTO, backup cadence, alerting and cost boundaries |

The owner's intent to use Cloudflare Workers for the new administration is recorded as the hosting direction. This does not establish runtime compatibility or authorize provisioning. The inspected public source baseline does not establish an existing Neon database or Prisma schema. Neon must not be described as an existing approved resource unless independently verified and explicitly selected through the relevant ADR/owner decision.

## 8. Traceability and status

- Each requirement ID is stable and must be referenced in design contracts, implementation tasks, test cases, defects and acceptance evidence.
- A requirement may be split into child requirements only while preserving its parent ID and traceability.
- MUST requirements cannot be silently deferred; any change requires owner change control and impact analysis.
- Implementation status and verification status remain separate. A built feature is not verified until evidence exists.
- No tests were executed for this specification because the owner instructed that the test campaign be deferred. The current work is planning and static source inspection only.

**Current document state:** IMPLEMENTED — owner review pending.  
**Next:** P1-001-E — build the requirement-to-phase/test traceability matrix and consolidated decision/open-question log. Then complete remaining Phase 1 architecture work packages and submit the complete package for Gate C review.
