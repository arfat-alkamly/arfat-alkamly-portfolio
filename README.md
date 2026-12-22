# ARFAT ALKAMLI — Digital Identity Platform (DIPEP)

> **Engineering source of truth for this branch:** this README is the entry point and operating contract for all DIPEP administration work. Read it before planning, editing, testing, or reviewing any task. The detailed implementation specification and execution registers linked below are mandatory companion references.

## 1. Project identity and objective

DIPEP (Digital Identity Platform Engineering Program) is the engineering program for a bilingual professional digital identity platform. It is not merely a static portfolio or a standalone admin screen. Its target is a governed platform consisting of:

- A public Arabic/English professional identity website.
- A private, owner-only administration control plane.
- Structured content management for professional identity, projects, credentials, skills, labs, research, education, experience, organizations and achievements.
- Secure media and document management.
- Localization, editorial review, publication lifecycle, revisions and audit history.
- Quality, security, accessibility, SEO and operational controls.

**Product principle:** content is structured data, not hard-coded page copy. Public experiences consume approved, published projections; private drafts and operational data remain private.

## 2. Current authorization boundary — mandatory

The owner approved the **Complete** product scope, **Premium** design direction and **Parallel** workstream strategy. The current authorization recorded for this planning stage is documentation-only.

### Allowed by the current approval
- Read and inspect the administration branch and its documentation.
- Maintain DIPEP plans, decision records, task registers, risk registers and evidence records in `feat/admin-vercel-runtime`.
- Perform read-only baseline checks when they do not expose secrets or modify external state.

### Not authorized without a new, explicit approval
- Application source-code edits or refactors.
- Database schema or data writes, migrations, imports, deletes or credential changes.
- Changes to Neon, Vercel, Cloudflare, GitHub Actions, domains, environment variables, access controls or deployment settings.
- Merge, production promotion, release or deployment.
- Any modification to the public `portfolio` branch or public production site.

A plan, task entry, test result or chat statement is not an implementation authorization. Obtain a separate approval for the exact workstream/environment before implementation. Public integration and production release require their own approval.

## 3. Repository and runtime boundaries

| Area | Current rule / observed state |
|---|---|
| Administration branch | `feat/admin-vercel-runtime` — the only branch authorized for current documentation work |
| Public branch | `portfolio` — protected; do not modify or merge into it |
| Admin Vercel project | `dipep-admin`; current inspected deployment is Preview, not Production |
| Admin app | React/Vite frontend with API/runtime integration; exact hosting topology must be resolved by ADR-001 before runtime changes |
| Database | Neon PostgreSQL development branch `br-orange-cake-bhkl0lsz`, database `neondb` |
| Identity | Neon Auth / Better Auth integration; owner-only, no public registration |
| Public website | Existing public product baseline; preserve current content, URLs, design value and behavior |

**Important reconciliation:** earlier documentation described a Cloudflare Worker administration runtime, while the inspected current deployment is Vercel Preview. Do not assume either topology is authoritative for future implementation until ADR-001 is resolved using repository code, deployment configuration and environment evidence.

## 4. Verified baseline — 2026-12-22

### 4.1 Administration application
- Current admin code includes a React/Vite application, API/runtime layer and Neon integration.
- Current interface shell includes overview, content and activity areas.
- A generic content manager exists; not all domain types have complete dedicated forms, and some workflows rely on generic JSON editing.
- Fourteen content types are registered in code, including projects, credentials, skills, labs, research, education, experience, organizations and achievements.
- Owner-protected content operations and public projection contracts exist in the codebase.
- Media, taxonomy, relations and site settings are not yet complete end-to-end.
- A full build, typecheck, automated test suite and browser E2E were **not run** during this documentation baseline. Do not claim they pass.

### 4.2 Development database inventory

Observed row counts in the inspected Neon development database:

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

Observed content distribution: 9 projects, 17 credentials, 17 labs, 13 research records and 4 skill-group records (60 total). Inspected content rows were draft/private. The 4 skill-group records may contain nested skills, but this has not been verified. Profile, education and experience completeness has not been established.

**Data provenance blocker:** earlier execution records describe an empty snapshot/no prior import, while the current development database contains 60 content records. The exact source, actor, timestamp and source hash have not been established. The historical `pre-content-import-snapshot` branch could not be inspected successfully. Therefore, neither its existence as a valid backup nor its restorability is confirmed. Do not re-import, overwrite, delete or treat any branch as a verified recovery point until provenance and recovery are established.

### 4.3 Deployment and access
- The inspected admin deployment was a READY Vercel Preview deployment, not a Production deployment.
- Preview SSO protection was enabled during inspection; do not disable or bypass it as part of routine work.
- No production deployment or public-branch change was authorized.
- Secrets, passwords, hashes, tokens and cookies must never be copied into documentation, logs, commits or chat.

## 5. Target product information architecture — Hybrid Gate Hub

The approved design direction is a controlled hybrid: six primary workspaces with URL-backed query tabs, plus an independently protected System route. Gate Hub is the working name for this administration experience; DIPEP remains the product and repository source of truth.

| Primary route | Workspace | Query tabs |
|---|---|---|
| `/admin/overview` | Overview | `summary`, `quality` |
| `/admin/profile` | Profile & CV | `identity`, `cv`, `education`, `experience`, `skills`, `organizations` |
| `/admin/engineering` | Engineering | `projects`, `labs` |
| `/admin/research` | Research & Credentials | `research`, `credentials` |
| `/admin/content` | Pages & Media | `pages`, `navigation`, `media`, `localization` |
| `/admin/publishing` | Publishing & Discovery | `queue`, `seo`, `preview` |
| `/admin/system` | System — separate protected control plane | `health`, `sessions`, `audit`, `settings` |

All fifteen capability domains remain in scope: overview; profile; CV; education; experience; skills/taxonomy; organizations/partnerships; projects; labs; research/publications; credentials; pages/navigation; media; localization; publishing/SEO; with System kept as a separate security boundary within the operational capability. The detailed v2 plan defines the exact traceability and module ownership.

Query tabs are navigation state only, never authorization. Every protected page, API and server action independently enforces server-side owner authorization. Tabs lazy-load their own data; they do not prefetch all workspaces. Unknown tab keys fall back safely. The System route uses a separate protected layout and stricter policy.

The interface must be responsive, mobile-first, Arabic RTL/English LTR, accessible and data-backed. Metrics and health states must come from actual database/provider checks; never use mock values or simulated green indicators. Keep the current public website and `portfolio` branch unchanged.

## 6. Target architecture and non-negotiable rules

- Prefer a **Modular Monolith** with explicit domain boundaries and stable contracts; avoid premature distributed services.
- PostgreSQL/Neon is the structured system of record, subject to approved schema and migration decisions.
- Keep public read models/projections separate from private administration commands and records.
- Enforce owner authorization server-side for every administrative operation; UI hiding is not authorization.
- No public sign-up; one owner account unless a separately approved policy changes this.
- Never expose drafts, private media, audit details, credentials, secrets or internal IDs through public endpoints.
- Validate inputs at API boundaries; use parameterized database access and least privilege.
- Keep secrets in managed environment configuration; never hard-code or log them.
- Use explicit migrations, backups and tested recovery procedures before risky data operations.
- Preserve Arabic RTL and English LTR behavior, localization completeness and accessible keyboard interaction.
- Maintain traceability from requirement → task → implementation → test → evidence → approval.

### Content lifecycle
`DRAFT → REVIEW → PUBLISHED → ARCHIVED`

Only approved content may enter the public projection. State transitions must be authorized, validated and auditable. Revisions must preserve history and identify the actor and change.

### Standards and quality targets
- WCAG 2.2 AA accessibility target.
- ISO 9241-210 human-centred design principles.
- ISO/IEC 25010 product quality model.
- OWASP ASVS 5.0.0 security verification baseline.
- Core Web Vitals targets: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.
- Lighthouse Performance target: 90 or higher, measured on a defined representative profile.
- No quality claim is accepted without reproducible evidence and a recorded test environment.

## 7. Two-stage execution roadmap

| Gate / stage | Scope | Required deliverable / exit condition |
|---|---|---|
| Stage 0 — Readiness (read-only) | Runtime topology, schema/migrations, data provenance, restore feasibility, auth/cookie design, storage decision and baseline checks | Evidence-backed ADRs and verified recovery path; unresolved blockers explicitly stop affected work |
| Stage 1 — Secure functional core | Hybrid shell, server-side owner access, real overview, Profile/CV, education, experience, skills, organizations, projects, labs, research, credentials, lifecycle, revisions/audit and public projection | Core capability acceptance, real DB reads/writes, transactional audit, negative authorization tests and recorded build/test evidence |
| Stage 2 — Complete operations | Pages/sections/navigation, secure media, complete localization, publishing preview, SEO, protected System route, sessions/settings/health and advanced security | End-to-end operational capabilities, media privacy, session/recovery evidence, WCAG and performance evidence |
| Integration / release gate | Cross-module regression, migration rehearsal, restore drill, security review, accessibility/performance verification and owner acceptance | Evidence-backed acceptance package; merge, public integration and deployment remain separately approved |

### Parallel workstreams

Parallel execution is permitted only after shared contracts and dependencies are stable:

- **A — Platform & architecture:** runtime topology, boundaries, toolchain, CI, API conventions and ADRs.
- **B — Data & domain:** content schema, source reconciliation, localization, taxonomy and relations.
- **C — CMS & workflow:** domain managers, validation, lifecycle, revisions and audit.
- **D — Media & site configuration:** storage, upload pipeline, media metadata, settings, SEO and navigation.
- **E — Experience, security & quality:** premium UI, responsive behavior, accessibility, threat controls and verification.

Workstreams must not independently change shared contracts or the same files/schema without coordination. Every task records owner, dependencies, permitted paths/resources, acceptance criteria and evidence. Run targeted checks during development and the agreed phase-level verification at each unit boundary; run full regression at integration gates rather than after every small edit.

## 8. Task register and dependencies

The detailed task register is maintained in `docs/DIPEP/ADMIN_COMPLETE_IMPLEMENTATION_PLAN.md` and the live status/evidence register in `docs/DIPEP/EXECUTION_REGISTERS.md`. Task families include:

- `DIPEP-BASE`: baseline, runtime topology, toolchain and readiness.
- `DIPEP-DATA`: provenance, data model, reconciliation, migration and integrity.
- `DIPEP-MEDIA`: storage, upload, metadata and media relationships.
- `DIPEP-CMS`: domain-specific content managers and validation.
- `DIPEP-ID`: profile and professional identity modules.
- `DIPEP-SITE`: navigation, site settings and public projections.
- `DIPEP-I18N`: Arabic/English completeness and RTL/LTR.
- `DIPEP-SEO`: metadata, structured data and discoverability.
- `DIPEP-WF`: review, publication lifecycle, revisions and audit.
- `DIPEP-UI`: premium interface, responsive design and accessibility.
- `DIPEP-SEC`: authentication, authorization, privacy and threat controls.
- `DIPEP-OPS`: CI/CD, observability, backup and recovery.
- `DIPEP-QA`: automated/manual verification and evidence.
- `DIPEP-INT`: cross-workstream integration and regression.
- `DIPEP-PUB`: separately approved public integration and release readiness.

### Mandatory initial sequence (read-only until separately authorized)
1. **BASE-001:** resolve current admin runtime/hosting topology with ADR-001.
2. **BASE-002:** inspect package scripts and run the agreed baseline typecheck/build/tests where permitted; record actual output.
3. **DATA-001:** reconcile the 60-row development content inventory with historical execution records and identify provenance.
4. **DATA-002:** verify backup/snapshot accessibility and restoration feasibility without changing data.
5. Review shared domain/API contracts and dependencies before opening parallel implementation work.

Do not skip a blocker by assuming a value, inventing evidence or importing data again.

## 9. Risk register — critical controls

| Risk | Impact | Required control |
|---|---|---|
| Runtime topology ambiguity (Cloudflare documentation vs Vercel Preview) | Wrong architecture/deployment changes | Resolve ADR-001 before runtime edits |
| Unknown provenance of 60 existing records | Data loss, duplicates or wrong public content | Read-only reconciliation, source mapping and verified recovery before writes |
| Unverified snapshot branch | False confidence in rollback | Prove accessibility and restore test; otherwise create an approved recovery plan |
| Partial domain coverage and generic JSON editing | Incomplete CMS and operator errors | Dedicated forms and domain validation for every approved type |
| Empty media/taxonomy/settings relations | Missing platform capabilities | Explicit domain design, migrations and end-to-end acceptance |
| Auth/session or access-control regression | Owner lockout or unauthorized access | Server-side authorization tests, session tests and recovery procedure |
| Preview SSO/environment mismatch | False test failures or accidental exposure | Document environment boundaries; preserve access protection |
| Parallel changes collide | Integration breakage | Stable contracts, file/schema ownership and dependency gates |
| Public/private content leakage | Privacy and reputation harm | Public projection allowlist and negative authorization tests |
| Unverified quality claims | Misleading release status | Evidence-based status vocabulary and reproducible checks |

## 10. Definition of done and acceptance criteria

A work item is complete only when all applicable conditions are met:

- Scope and affected dependencies are documented; no unrelated regression is introduced.
- Acceptance criteria are testable and mapped to the requirement/task.
- Domain validation, authorization and failure states are covered.
- Arabic and English content/layout behavior is verified where relevant.
- Draft/private data is excluded from public responses and media access.
- Database changes use reviewed migrations and a verified recovery path.
- Tests and checks are run in a recorded environment; results and relevant logs are attached without secrets.
- Accessibility, responsive behavior, performance and security checks meet the applicable gate.
- Documentation, decision records and execution registers are updated.
- Implementation status is not marked VERIFIED until evidence exists.
- Integration, deployment and owner acceptance are recorded as separate states.

### Status vocabulary
- `NOT_STARTED`: no work begun.
- `IN_PROGRESS`: actively underway.
- `BLOCKED`: cannot proceed; blocker documented.
- `IMPLEMENTED`: change exists; verification may be incomplete.
- `VERIFIED`: required checks passed with evidence.
- `INTEGRATED`: approved change merged into its intended target.
- `DEPLOYED`: deployment exists and is identified.
- `ACCEPTED`: owner accepted the delivered result.
- `REJECTED` / `DEFERRED`: explicitly not accepted / postponed.

Never conflate IMPLEMENTED, VERIFIED, INTEGRATED, DEPLOYED and ACCEPTED.

## 11. Mandatory working protocol for future tasks

Before every task:
1. Read this README.
2. Read the relevant sections of `docs/DIPEP/ADMIN_COMPLETE_IMPLEMENTATION_PLAN.md`.
3. Read the latest `docs/DIPEP/EXECUTION_REGISTERS.md` entries and relevant ADRs.
4. Inspect the current branch/head and actual state; do not rely on stale chat context.
5. Perform cross-impact analysis: callers, shared types, API contracts, schema, public projection, localization, security and deployment.
6. Confirm that the task has explicit authorization for the intended paths and environment.
7. Record dependencies, acceptance criteria and rollback/recovery implications before changes.

During and after the task:
- Work only within the approved branch and scope.
- Do not expose secrets or personal credentials.
- Run focused tests during implementation and phase-level tests at the agreed boundary.
- Record exact commands, outcomes, environment, commit and evidence.
- Update task/risk/decision registers.
- Stop at the approval gate; never merge or deploy by implication.

## 12. Source-of-truth documentation

| Document | Purpose |
|---|---|
| [Complete Administration Engineering Plan](docs/DIPEP/ADMIN_COMPLETE_IMPLEMENTATION_PLAN.md) | Detailed phases, work packages, tasks, risks, dependencies and acceptance criteria |
| [Execution Registers](docs/DIPEP/EXECUTION_REGISTERS.md) | Current task states, decisions, evidence and chronological execution log |
| [Master Plan](docs/DIPEP/MASTER_PLAN.md) | Program-wide scope and governing principles |
| [Execution Methodology](docs/DIPEP/EXECUTION_METHODOLOGY.md) | Planning → Design → Execution → Experiment/Test method |
| [System Design Contracts](docs/DIPEP/SYSTEM_DESIGN_CONTRACTS.md) | Architecture and interface constraints |
| [Security & Privacy Threat Model](docs/DIPEP/SECURITY_PRIVACY_THREAT_MODEL.md) | Security and privacy requirements |
| [Quality Verification Framework](docs/DIPEP/QUALITY_VERIFICATION_FRAMEWORK.md) | Quality gates and verification evidence |

The detailed plan and execution register are mandatory, not optional reading. If this README conflicts with a newer owner-approved decision or detailed plan, stop and reconcile the documents before acting.

## 13. Current status

**Planning documentation:** recorded and verified on `feat/admin-vercel-runtime`.  
**Implementation:** not started under the current documentation-only authorization.  
**Database writes/imports:** not authorized.  
**Public branch changes:** not authorized.  
**Production deployment/merge:** not authorized.  
**Next action:** complete the read-only readiness sequence in Section 8, then request/obtain explicit implementation authorization for the first workstream.

---

**Platform principle:** Build deliberately. Preserve evidence. Protect the public identity. Never claim work that has not been verified.
