# DIPEP — Execution Registers

These registers are the operational source of truth. Update them with each meaningful implementation or verification change. Never infer completion from intention or chat narration.

## 1. Status vocabulary

| Status | Meaning |
|---|---|
| `NOT_STARTED` | No work has begun |
| `IN_PROGRESS` | Work is actively underway |
| `BLOCKED` | Cannot proceed; blocker recorded |
| `IMPLEMENTED` | Change exists, but verification may be incomplete |
| `VERIFIED` | Required checks passed with evidence |
| `INTEGRATED` | Approved change is merged into its intended integration target |
| `REJECTED` | Reviewed and intentionally not accepted |
| `DEFERRED` | Owner/plan decision postpones the work |

State distinctions are mandatory:
- IMPLEMENTED ≠ VERIFIED
- VERIFIED ≠ INTEGRATED
- INTEGRATED ≠ DEPLOYED
- DEPLOYED ≠ ACCEPTED

## 2. MASTER_ROADMAP

| Phase | Name | Current status | Exit deliverable |
|---|---|---|---|
| 0 | Baseline & Repository Reconciliation | IN_PROGRESS | Baseline report, repository map, risk and integration registers |
| 1 | Architecture & Product Specification | NOT_STARTED | Approved product, domain, architecture, threat and acceptance specifications |
| 2 | Engineering Foundation | NOT_STARTED | Deterministic toolchain, CI gates, test and security foundation |
| 3 | Identity & Content Architecture | NOT_STARTED | Approved content model, localization and import plan |
| 4 | Database & Storage Foundation | NOT_STARTED | Verified schema, migrations, repositories, storage and recovery |
| 5 | Authentication & Admin Security | NOT_STARTED | Verified owner-only auth/session/authorization |
| 6 | Complete CMS Dashboard | NOT_STARTED | Complete tested owner content-management workflows |
| 7 | Public Platform Integration | NOT_STARTED | Public site backed by governed content with no privacy regressions |
| 8 | UX/UI & Accessibility Excellence | NOT_STARTED | Responsive and accessibility evidence |
| 9 | Security, Performance & Reliability | NOT_STARTED | Security/performance/recovery verification |
| 10 | Integration & Regression | NOT_STARTED | Full regression and integration report |
| 11 | Production Readiness | NOT_STARTED | Approved release and rollback package |
| 12 | Continuous Improvement | NOT_STARTED | Maintenance and monitoring cadence |

## 3. Current baseline facts (audit snapshot)

- Repository: `arfat-alkamly/arfat-alkamly-portfolio`.
- Production branch: `portfolio`.
- Audited production HEAD: `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`.
- Independent work branch: `ee/security-ci-foundation`, created from the audited production baseline.
- PR #41 performance/images: merged.
- PR #42 multilingual navigation: merged.
- PR #38 baseline security improvements: merged.
- PR #40 security branch: open at audit time; behind production by two commits and reported non-mergeable; requires reinspection and selective port/rebase.
- PR #39: older overlapping security work; inspect before any reuse.
- PR #26 and #24: legacy and substantially behind; do not merge wholesale.
- The initial browser audit covered 13 core Arabic/English routes; no obvious runtime failure was observed in that limited pass.
- Mobile viewport testing, Lighthouse/Core Web Vitals measurements and formal accessibility scans were not completed in that audit.
- Existing application uses Next.js/React/TypeScript/Tailwind; exact versions and configuration must be rechecked before changes.
- At the time of audit Vercel used Node 26.x while GitHub Actions used Node 20.
- No production lockfile was found at that time.
- No completed CMS/admin/database/object-storage platform was found in the audited production baseline.
- No `llms.txt` was found in the audited production baseline.
- Some section pages inherited home-page Open Graph/Twitter metadata.
- Audit results are a snapshot. Revalidate remote state and current files before acting.

## 4. TASK_REGISTRY

Add one row per coherent task. Use stable IDs such as `DIPEP-P0-001`.

| Task ID | Phase | Task | Status | Branch | Base SHA | Dependencies | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|
| DIPEP-P0-001 | 0 | Confirm production branch and baseline SHA | VERIFIED | — | — | — | Audit record in project history; recheck before integration | Initial snapshot |
| DIPEP-P0-002 | 0 | Reconcile existing PRs and merged work | IN_PROGRESS | — | — | P0-001 | PR states #38/#41/#42 and open PR review notes | Reinspect live state |
| DIPEP-P0-003 | 0 | Complete source, route, config and dependency inventory | IN_PROGRESS | ee/security-ci-foundation | 1498ccb4 | P0-001 | To be added | No code changes yet |
| DIPEP-P0-004 | 0 | Establish complete baseline quality measurements | NOT_STARTED | — | — | P0-003 | — | Mobile, Lighthouse, CWV, accessibility |
| DIPEP-P0-005 | 0 | Close baseline report and risk register | NOT_STARTED | — | — | P0-002..004 | — | Requires evidence |
| DIPEP-P1-001 | 1 | Approve product requirements and user journeys | NOT_STARTED | — | — | P0-005 | — | |
| DIPEP-P1-002 | 1 | Approve domain model and ERD | NOT_STARTED | — | P1-001 | — | |
| DIPEP-P1-003 | 1 | Approve module contracts and ADRs | NOT_STARTED | — | P1-001, P1-002 | — | |
| DIPEP-P2-001 | 2 | Establish deterministic toolchain and CI | NOT_STARTED | ee/security-ci-foundation | 1498ccb4 | P1 decisions as applicable | — | Scope approval required before implementation |
| DIPEP-P3-001 | 3 | Define normalized content and localization schemas | NOT_STARTED | — | — | P1-002 | — | |
| DIPEP-P4-001 | 4 | Select and establish database/storage | NOT_STARTED | — | — | P1 ADRs, P3-001 | — | Provider approval required |
| DIPEP-P5-001 | 5 | Implement owner-only authentication and authorization | NOT_STARTED | — | — | P2, P4 | — | |
| DIPEP-P6-001 | 6 | Implement CMS managers and media library | NOT_STARTED | — | — | P5, P4 | — | |
| DIPEP-P7-001 | 7 | Integrate public pages with governed content | NOT_STARTED | — | — | P6, P3 | — | Preserve existing content/design |
| DIPEP-P8-001 | 8 | Complete UX/accessibility verification | NOT_STARTED | — | — | P6, P7 | — | |
| DIPEP-P9-001 | 9 | Complete security/performance/reliability hardening | NOT_STARTED | — | — | P2..P8 | — | |
| DIPEP-P10-001 | 10 | Complete integration/regression suite | NOT_STARTED | — | — | P9 | — | |
| DIPEP-P11-001 | 11 | Production readiness and release approval | NOT_STARTED | — | — | P10 | — | Deployment approval separate |
| DIPEP-P12-001 | 12 | Establish continuous improvement cadence | NOT_STARTED | — | — | P11 | — | |

This is the initial register, not an exhaustive breakdown of every subtask. Add granular tasks before implementation, with acceptance criteria and owners.

## 5. ENGINEERING_DECISIONS

Record decisions in this format:

| ADR ID | Date | Decision | Status | Context/options | Rationale | Consequences |
|---|---|---|---|---|---|---|
| ADR-0001 | 2026-12-18 | Adopt Modular Monolith as target architecture | APPROVED | Modular Monolith vs microservices | Lean, cohesive deployment with explicit internal boundaries | Must enforce module contracts and avoid coupling |
| ADR-0002 | 2026-12-18 | Treat this directory as durable DIPEP source of truth | APPROVED | Chat-only notes vs repository docs | Durable across sessions and contributors | Keep registers and handoffs current |
| ADR-0003 | Pending | Database provider and region | NOT_DECIDED | Evaluate PostgreSQL providers | Cost, security, backups, region and compatibility | No provisioning until approved |
| ADR-0004 | Pending | ORM and migration strategy | NOT_DECIDED | Compare supported candidates | Type safety, migration quality and portability | No ORM commitment until approved |
| ADR-0005 | Pending | Object storage provider | NOT_DECIDED | Compare cost, access controls and delivery | Secure media lifecycle | No production bucket until approved |
| ADR-0006 | Pending | Authentication/session strategy | NOT_DECIDED | Managed provider vs vetted implementation | Security and operational burden | No auth provider commitment until approved |

For new decisions, create a detailed ADR under `docs/DIPEP/decisions/ADR-NNNN-title.md` and link it here.

## 6. INTEGRATION_REGISTRY

| Branch / PR | Intended scope | State at last audit | Required action | Approval |
|---|---|---|---|---|
| portfolio | Production | Active production branch | Protect; recheck current HEAD | Existing production |
| ee/security-ci-foundation | Documentation and first engineering foundation lane | Created; initially clean | Continue only within approved scope | Implementation scope must be explicit |
| PR #41 | Performance and image optimization | Merged | Preserve; do not duplicate | Integrated |
| PR #42 | Multilingual navigation | Merged | Preserve; regression-test | Integrated |
| PR #38 | Baseline security improvements | Merged | Preserve; extend carefully | Integrated |
| PR #40 | Security/CSP/dependency/CI improvements | Open at audit time | Reinspect; selectively reconcile and verify | Not approved for merge |
| PR #39 | Older overlapping security changes | Open at audit time | Compare against #40 and production | Not approved |
| PR #26 | Legacy project/content changes | Open at audit time | Ownership and content review; no wholesale merge | Not approved |
| PR #24 | Legacy changes | Open at audit time | Selective review only | Not approved |

Before integration, update this table with exact current base/head SHAs, changed files, CI results, conflicts, PR URL, reviewer outcome and owner approval.

## 7. QUALITY_EVIDENCE

Use this evidence schema:

| Evidence ID | Task ID | Commit/PR | Quality track | Test/measurement | Environment | Result | Artifact/link | Date |
|---|---|---|---|---|---|---|---|---|
| QE-P0-001 | DIPEP-P0-001 | baseline 1498ccb4 | DevOps / Integrity | Branch and PR inventory | GitHub | PARTIAL | This register and audit notes | 2026-12-18 |
| QE-P0-002 | DIPEP-P0-003 | baseline 1498ccb4 | Architecture / QA | 13-route initial browser smoke | Browser audit | PASS WITH LIMITATIONS | Audit notes; mobile and metrics not covered | 2026-12-18 |

Never fabricate evidence IDs, links, results, measurements or test runs. Add exact command, version, environment, route/device and output location when recording automated results.

## 8. Risk register

| Risk ID | Risk | Severity | Mitigation | Status |
|---|---|---|---|---|
| R-001 | Legacy branches/PRs contain stale or unrelated content | High | Inspect ownership and diff; selective port only | OPEN |
| R-002 | Duplicate Vercel projects may trigger duplicate builds/usage | Medium | Inspect project settings; do not delete/change without approval | OPEN |
| R-003 | Node mismatch between Vercel and CI | Medium | Align after compatibility review | OPEN |
| R-004 | Missing lockfile makes dependency resolution non-deterministic | High | Select package manager and commit lockfile | OPEN |
| R-005 | CSP may break third-party embeds or framework scripts | High | Test report-only and production-like routes before enforcement | OPEN |
| R-006 | No measured mobile/CWV/accessibility baseline | Medium | Establish baseline before claiming improvement | OPEN |
| R-007 | Admin/backend introduction may expose private data if boundaries are weak | Critical | Threat model, server-side authorization and negative tests | OPEN |
| R-008 | Media upload may create unsafe content or public leakage | High | Validate files and enforce storage access policies | OPEN |

## 9. Register maintenance rules

- Update status only when evidence supports the transition.
- Record blockers with owner, impact and next action.
- Link every implementation task to branch and commit.
- Link every integration to PR and approval.
- Keep decisions immutable; supersede with a new ADR rather than rewriting history.
- Add exact test results, including failures.
- Never delete historical records; mark rejected/deferred/superseded.
- At each session close, update roadmap, tasks, decisions, integration and evidence records.
