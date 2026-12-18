# DIPEP — Requirements Traceability and Verification Planning Matrix

**Document ID:** DIPEP-P1-001-E  
**Phase:** 1 — Architecture & Product Specification  
**Status:** IMPLEMENTED — owner review pending  
**Baseline:** production branch `portfolio` at `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`  
**Related:** P1-001-A product vision; P1-001-B journeys; P1-001-C taxonomy/visibility; P1-001-D functional and non-functional requirements.

## 1. Purpose

This matrix links stable requirements to their implementation phases, verification cases, evidence expectations and unresolved decisions. It is a planning artifact: it does not claim that implementation or tests have occurred.

The Master Plan remains authoritative. This matrix does not grant Gate C, authorize code changes, select providers, provision infrastructure, create secrets, merge or deploy.

## 2. Verification levels

| Level | Meaning | Typical use |
|---|---|---|
| V0 — Specification review | Validate requirement clarity, scope, ownership and traceability | Phase 1 |
| V1 — Static/source review | Inspect source, contracts, configuration, migrations and policy implementation without executing application behavior | Design/foundation review |
| V2 — Unit/domain | Test isolated domain rules, validators, state transitions and utility behavior | P3/P5/P6 |
| V3 — API/integration | Test authenticated APIs, persistence, provider adapters, media, cache and publication flows | P4/P5/P6/P7 |
| V4 — Cross-surface regression | Verify public/admin surfaces, locales, devices, SEO, privacy, accessibility and existing content | P7/P8/P10 |
| V5 — Production/operational | Verify deployed health, security boundaries, recovery, telemetry and release behavior | P11 |

Evidence must identify the exact commit/build/environment, test case, input conditions, outcome, artifacts and known limitations. A test level is not passed merely because a task is implemented or a CI workflow exists.

## 3. Stable verification case catalogue

### 3.1 Identity, public experience and administration

| Case ID | Verification objective | Requirement coverage | Phase / level |
|---|---|---|---|
| TC-ID-001 | Verify approved identity fields, provenance and accurate public presentation | FR-ID-001, FR-ID-004 | P3/P6/P7 — V0→V4 |
| TC-ID-002 | Verify Arabic/English identity equivalence, locale switching and RTL/LTR semantics | FR-ID-002, FR-LOC-001/002, NFR-LOC-001 | P7/P8 — V2→V4 |
| TC-ID-003 | Attempt to retrieve private identity fields through every public projection and metadata surface | FR-ID-003, NFR-PRIV-002 | P5/P7/P9 — V3→V5 |
| TC-ADM-001 | Verify the administration is independently built and deployed without a runtime dependency on the public site's host | FR-ADM-001, DEC-REQ-003, NFR-PORT-001 | P2/P11 — V1→V5 |
| TC-ADM-002 | Verify unauthenticated, unauthorized and cross-object administrative requests are denied server-side | FR-ADM-002, NFR-SEC-001/002 | P5/P9 — V2→V5 |
| TC-ADM-003 | Verify sign-in, session creation, expiry, logout, revocation and replay resistance | FR-ADM-003, FR-SEC-003, NFR-SEC-003 | P5 — V2→V5 |
| TC-ADM-004 | Verify public registration routes and endpoints do not exist or are denied | FR-ADM-004 | P5 — V3 |
| TC-ADM-005 | Reconcile dashboard content counts against authoritative persisted records and lifecycle filters | FR-ADM-005 | P6 — V3 |
| TC-ADM-006 | Verify missing provider integrations show not connected/not measured, never false zero/healthy | FR-ADM-006, FR-ANA-002, FR-OPS-001 | P6/P9 — V1→V4 |
| TC-ADM-007 | Verify recent activity and pending work are derived from actual audit/content state | FR-ADM-007 | P6 — V3 |
| TC-ADM-008 | Verify search/filter/sort/pagination correctness, authorization and bounded query behavior | FR-ADM-008 | P6/P9 — V2→V4 |

### 3.2 Content lifecycle and domain modules

| Case ID | Verification objective | Requirement coverage | Phase / level |
|---|---|---|---|
| TC-CMS-001 | Create/read/update/archive records and verify persistence for every approved content family | FR-CMS-001, FR-DOM-001..008 | P3/P6 — V2→V3 |
| TC-CMS-002 | Prove saving/editing a draft never exposes it through public routes, APIs, search or cache | FR-CMS-002, NFR-PRIV-002 | P6/P7 — V3→V4 |
| TC-CMS-003 | Verify preview matches intended public rendering while remaining private and non-indexable | FR-CMS-003 | P6/P7 — V3→V4 |
| TC-CMS-004 | Verify publication requires owner authorization, validation, PUBLIC visibility and an audit event | FR-CMS-004, FR-SEC-001 | P5/P6 — V2→V3 |
| TC-CMS-005 | Verify unpublish/archive removes public eligibility and handles cache, sitemap and URL consequences | FR-CMS-005, FR-SEO-002, NFR-SEO-001 | P7/P10 — V3→V4 |
| TC-CMS-006 | Verify stable slugs/URLs and explicit redirects for approved breaking URL changes | FR-CMS-006, NFR-SEO-001 | P7/P10 — V4 |
| TC-CMS-007 | Verify ownership/source provenance and evidence references are mandatory where required | FR-CMS-007, FR-DOM-007, NFR-DATA-001 | P3/P6 — V2→V3 |
| TC-CMS-008 | Verify domain-specific statuses do not overstate completion, publication or credential verification | FR-CMS-008, FR-DOM-003/005/006 | P3/P6 — V0→V4 |
| TC-CMS-009 | Verify revision history and restore create traceable events without erasing prior audit history | FR-CMS-009, FR-SEC-001 | P6 — V2→V3 |
| TC-CMS-010 | Verify stale edits produce a conflict and do not silently overwrite newer content | FR-CMS-010, NFR-REL-001 | P6 — V2→V3 |
| TC-CMS-011 | If scheduling is approved, verify timezone, queue, cancellation, retry and failure semantics | FR-CMS-011, DEC-REQ-011 | P6/P9 — V3→V5 |
| TC-DOM-001 | Verify project category, stack, contribution, ownership, status, locale and external-link integrity | FR-DOM-002 | P6/P7 — V2→V4 |
| TC-DOM-002 | Verify credential type, issuer, holder, date, certificate evidence and verification URL accuracy | FR-DOM-003 | P6 — V2→V4 |
| TC-DOM-003 | Reconcile skill taxonomy with CV representation and prevent conflicting duplicate sources | FR-DOM-004, CT-OPEN-01 | P3/P6 — V1→V4 |
| TC-DOM-004 | Verify research authorship, publication state, references and attachments | FR-DOM-005 | P3/P6 — V2→V4 |
| TC-DOM-005 | Verify laboratory publication excludes unsafe targets, secrets and restricted raw evidence | FR-DOM-006 | P6/P9 — V2→V4 |
| TC-DOM-006 | Verify organizations and personal identity remain separate, with explicit founder/contributor relations | FR-DOM-007 | P3/P6 — V2→V4 |

### 3.3 Localization, media, SEO and analytics

| Case ID | Verification objective | Requirement coverage | Phase / level |
|---|---|---|---|
| TC-LOC-001 | Verify required Arabic/English fields, completeness indicators and fallback policy | FR-LOC-001/002, NFR-LOC-001 | P3/P7/P8 — V2→V4 |
| TC-MED-001 | Verify upload authorization, file signature/MIME/extension/size/dimension validation and rejection behavior | FR-MED-001/002, NFR-SEC-004/005 | P4/P6/P9 — V2→V5 |
| TC-MED-002 | Verify media ownership, rights/source, alt text, locale, visibility and content references | FR-MED-003 | P6/P8 — V2→V4 |
| TC-MED-003 | Verify replace/delete operations detect references and preserve recovery integrity | FR-MED-004, NFR-DATA-001 | P6 — V2→V3 |
| TC-MED-004 | Attempt unauthorized direct access to private originals and object URLs; inspect metadata, caches and logs for leakage | FR-MED-005, NFR-PRIV-002 | P5/P6/P9 — V3→V5 |
| TC-MED-005 | Scan all AEGIS-TITAN public projections, metadata, structured data, alt text, media and indexing surfaces for restricted disclosure | FR-MED-006 | P7/P9 — V1→V5 |
| TC-SEO-001 | Verify localized title/description/canonical/social metadata and approved owner overrides | FR-SEO-001 | P6/P7 — V3→V4 |
| TC-SEO-002 | Verify sitemap, robots and structured data include only published eligible content and valid locale alternates | FR-SEO-002, NFR-SEO-001 | P7/P10 — V3→V4 |
| TC-SEO-003 | Verify indexing status is sourced from an authenticated provider and freshness is visible | FR-SEO-003, DEC-REQ-005 | P8/P9 — V3→V5 |
| TC-ANA-001 | Reconcile analytics values with the approved source, metric definitions, period and freshness | FR-ANA-001/002 | P8/P9 — V3→V5 |
| TC-CON-001 | Verify public contact channels are owner-editable, validated and rendered only after publication | FR-CON-001 | P6/P7 — V2→V4 |
| TC-CON-002 | If inbound submissions are managed, verify least-privilege access, retention, deletion, export and anti-abuse | FR-CON-002, NFR-PRIV-001 | P5/P6/P9 — V3→V5 |

### 3.4 Security, operations and quality attributes

| Case ID | Verification objective | Requirement coverage | Phase / level |
|---|---|---|---|
| TC-SEC-001 | Verify audit events for content, security and account actions; confirm sensitive payloads are redacted | FR-SEC-001, NFR-AUD-001 | P5/P6/P9 — V2→V5 |
| TC-SEC-002 | Scan client bundles, API responses, logs and repository/configuration for secret exposure | FR-SEC-002, NFR-SEC-004 | P2/P5/P9 — V1→V5 |
| TC-SEC-003 | Verify recovery, emergency revocation and session invalidation behavior | FR-SEC-003 | P5 — V2→V5 |
| TC-SEC-004 | Verify CSRF/origin validation, cookie flags, rate limits and abuse controls | NFR-SEC-003/005 | P5/P9 — V2→V5 |
| TC-PRIV-001 | Review data minimization, purpose, access, retention and deletion for every sensitive data class | NFR-PRIV-001 | P1/P5 — V0→V4 |
| TC-PRIV-002 | Verify private content cannot leak through APIs, public pages, metadata, search, cache or media | FR-ID-003, FR-CMS-002, FR-MED-005/006, NFR-PRIV-002 | P5/P7/P9 — V3→V5 |
| TC-OPS-001 | Verify database/API/Worker/storage health from real checks and safely handle unavailable providers | FR-OPS-001, NFR-OBS-001 | P2/P9 — V3→V5 |
| TC-OPS-002 | Verify deployment version, outcome and rollback information where supported | FR-OPS-002 | P9/P11 — V3→V5 |
| TC-OPS-003 | Execute backup/restore rehearsal and reconcile restored content and references | FR-OPS-003, NFR-REL-002 | P4/P9/P11 — V3→V5 |
| TC-OPS-004 | Verify bounded timeouts, safe retries, idempotency and partial-failure handling | FR-OPS-004, NFR-REL-001 | P6/P9 — V2→V5 |
| TC-ACC-001 | Keyboard-only, focus order/visibility, semantics, labels, error identification and screen-reader review | NFR-ACC-001 | P8/P10 — V4 |
| TC-UX-001 | Validate core journeys with representative usability tasks and owner review | NFR-UX-001 | P8 — V0/V4 |
| TC-RESP-001 | Verify core journeys at 375px, 1440px and intermediate widths | NFR-RESP-001 | P8/P10 — V4 |
| TC-PERF-001 | Measure LCP, INP and CLS with reproducible device/network and field/lab context | NFR-PERF-001 | P9/P10 — V4/V5 |
| TC-PERF-002 | Capture reproducible Lighthouse reports; investigate any score below target without treating score as sole acceptance | NFR-PERF-002 | P9/P10 — V4 |
| TC-COMP-001 | Verify agreed browser/device support matrix | NFR-COMP-001 | P8/P10 — V4 |
| TC-ARCH-001 | Review dependency direction, bounded contexts, provider adapters and portability/exit strategy | NFR-MAINT-001, NFR-PORT-001 | P2/P3/P4 — V1 |
| TC-TEST-001 | Verify every MUST requirement has at least one case, expected result, owner and evidence reference before release | NFR-TEST-001 | P1/P10 — V0/V1 |

## 4. Requirement-to-case coverage index

| Requirement family | Requirement IDs | Verification cases |
|---|---|---|
| Identity | FR-ID-001..004 | TC-ID-001..003 |
| Administration | FR-ADM-001..008 | TC-ADM-001..008 |
| Content lifecycle | FR-CMS-001..011 | TC-CMS-001..011 |
| Content domains | FR-DOM-001..008 | TC-DOM-001..006 plus TC-CMS-001/007/008 |
| Localization | FR-LOC-001..002 | TC-LOC-001, TC-ID-002 |
| Media | FR-MED-001..006 | TC-MED-001..005 |
| SEO | FR-SEO-001..003 | TC-SEO-001..003 |
| Analytics | FR-ANA-001..002 | TC-ANA-001, TC-ADM-006 |
| Contact | FR-CON-001..002 | TC-CON-001..002 |
| Security | FR-SEC-001..003 | TC-SEC-001..004 |
| Operations | FR-OPS-001..004 | TC-OPS-001..004 |
| Security quality | NFR-SEC-001..005 | TC-ADM-002/003, TC-MED-001/004, TC-SEC-002/004 |
| Privacy | NFR-PRIV-001..002 | TC-PRIV-001..002 |
| Accessibility / UX | NFR-ACC-001, NFR-UX-001 | TC-ACC-001, TC-UX-001 |
| Responsive / localization | NFR-RESP-001, NFR-LOC-001 | TC-RESP-001, TC-LOC-001 |
| Performance | NFR-PERF-001..002 | TC-PERF-001..002 |
| Reliability / recovery | NFR-REL-001..002 | TC-CMS-010, TC-OPS-003/004 |
| Data integrity / audit | NFR-DATA-001, NFR-AUD-001 | TC-CMS-007, TC-MED-003, TC-SEC-001 |
| Maintainability / portability | NFR-MAINT-001, NFR-PORT-001 | TC-ARCH-001, TC-ADM-001 |
| Observability | NFR-OBS-001 | TC-OPS-001 |
| Compatibility | NFR-COMP-001 | TC-COMP-001 |
| Testability | NFR-TEST-001 | TC-TEST-001 |
| Discoverability | NFR-SEO-001 | TC-CMS-005/006, TC-SEO-002 |

The detailed case-to-requirement references above are authoritative if this summary index is abbreviated.

## 5. Decision and risk traceability

| Decision / risk | Related requirements | Resolution owner / phase | Blocking consequence |
|---|---|---|---|
| Database/ORM and Worker driver compatibility | FR-ADM-001, FR-OPS-001, NFR-PORT-001 | P1-003 ADR; P4 approval | No schema, migrations or runtime connection implementation |
| Object storage and private/public media delivery | FR-MED-001..005 | P1-003 ADR; P4 approval | No upload implementation or media migration |
| Cloudflare Worker runtime, routes, assets and secrets | FR-ADM-001, FR-OPS-001/002 | P1-003 ADR; P2 Gate C scope | No application creation/deployment |
| Admin authentication, recovery and session policy | FR-ADM-002..004, FR-SEC-003, NFR-SEC-001..005 | P1-003-C/D; P5 | No admin auth implementation |
| Duplicate CV credentials/skills and lab sources | FR-DOM-003/004/006, FR-CMS-007 | P1-001-D/E and P3 | No import or source retirement |
| Inline research records and identity copy spread | FR-DOM-005, FR-ID-001/004 | P1-001-D/E and P3 | No migration before content reconciliation |
| AEGIS-TITAN disclosure and route review | FR-MED-006, NFR-PRIV-002 | Owner privacy review; P7/P9 | Restricted content cannot be imported/published |
| Analytics/Search Console provider and privacy basis | FR-SEO-003, FR-ANA-001/002 | P1-003 ADR and owner approval | Dashboard reports not connected/not measured |
| Contact submission retention and deletion | FR-CON-002, NFR-PRIV-001 | Security/privacy ADR | Submission management remains out of scope |
| Backup/recovery objectives | FR-OPS-003, NFR-REL-002 | P1-003 ADR and P4 | No recovery claim or production readiness |
| Browser support and operational SLOs | NFR-COMP-001, DEC-REQ-009/010 | P1-001-D / P1-003 | Targets remain TBD; no unsupported promise |

## 6. Evidence register template

For every executed verification case, record:

| Field | Required value |
|---|---|
| Evidence ID | Stable ID such as `EV-TC-ADM-002-001` |
| Requirement / case | Exact FR/NFR and TC IDs |
| Commit | Full tested commit SHA |
| Environment | Local, test, staging or production; never ambiguous |
| Preconditions | Account/role/data/locale/device/network assumptions |
| Procedure | Reproducible steps or command |
| Expected result | Explicit pass/fail condition |
| Actual result | Observed output, not inferred |
| Artifact | Log, report, screenshot, trace or provider result |
| Status | NOT_RUN, PASS, FAIL, BLOCKED or WAIVED with owner approval |
| Reviewer/date | Who reviewed and when |
| Limitations | Coverage gaps, flaky behavior or environment constraints |

No evidence record may be marked PASS without an actual executed result. A waiver requires an explicit owner decision, rationale, scope and expiry/revisit condition.

## 7. Test execution sequencing

The project owner's current instruction is to defer the test campaign while completing the planning and implementation work efficiently. Accordingly:

1. No runtime, unit, integration, browser, security or performance tests are executed as part of this Phase 1 documentation task.
2. Static source inspection and document consistency checks are not represented as application test passes.
3. During implementation, apply the owner methodology's staged approach: task guardrails and focused checks at meaningful boundaries; module tests when a coherent module is complete; integration tests at major integration points; consolidated full regression before acceptance.
4. Execute the required security, privacy, authorization, media, accessibility, responsive, SEO, performance, recovery and production checks before their respective phase gates.
5. Never defer all testing until after deployment. Gate E requires evidence from pre-production verification and post-deployment health checks.

## 8. Phase 1 completion checklist

- [x] P1-001-A product vision, audiences and scope specification written and owner-reviewed (VERIFIED for design review).
- [ ] P1-001-B public and owner journey specification owner-reviewed (currently IMPLEMENTED; owner review pending).
- [ ] P1-001-C content taxonomy and ownership/visibility specification owner-reviewed (currently IMPLEMENTED; owner review pending).
- [ ] P1-001-D functional/non-functional requirements owner-reviewed (currently IMPLEMENTED; owner review pending).
- [ ] P1-001-E traceability and decision matrix owner-reviewed (this document; IMPLEMENTED pending review).
- [ ] P1-002 domain model, entities, invariants, attributes, relationships, ERDs and legacy mapping completed.
- [ ] P1-003 module/API/auth/media/cache contracts, architecture/security/provider ADRs and verification strategy completed.
- [ ] Cross-document consistency and implementation feasibility reviewed.
- [ ] Owner Gate C explicitly granted for a defined implementation scope.

Phase 1 remains IN_PROGRESS until all required specifications are complete and Gate C is explicitly granted. A document being IMPLEMENTED does not make it VERIFIED, INTEGRATED or ACCEPTED.

## 9. Current execution record

- This document is a planning/traceability artifact only.
- Requirements are mapped to verification cases; none of these cases is claimed to have run.
- No application source, dependencies, database, storage, authentication, provider configuration, production setting, PR, merge or deployment was changed.
- The current source findings remain bounded to the inspected production repository and commit stated above.
- Next work: owner review of P1-001-B/C/D/E; continue P1-002-A entity identification and P1-003-A module boundaries only after the Phase 1 dependencies and review order are respected.
