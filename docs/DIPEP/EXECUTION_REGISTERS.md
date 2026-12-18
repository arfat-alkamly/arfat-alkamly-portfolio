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
| DIPEP-GOV-001 | Cross-program | Adopt and publish owner-created four-axis execution methodology | IMPLEMENTED | ee/security-ci-foundation | d29aebb6 | Owner direction | Documentation commits a70d7f6a, 256a6124, d29aebb6 | Documentation-only; branch not merged |

This is the initial register, not an exhaustive breakdown of every subtask. Add granular tasks before implementation, with acceptance criteria and owners.

## 5. ENGINEERING_DECISIONS

Record decisions in this format:

| ADR ID | Date | Decision | Status | Context/options | Rationale | Consequences |
|---|---|---|---|---|---|---|
| ADR-0001 | 2026-12-18 | Adopt Modular Monolith as target architecture | APPROVED | Modular Monolith vs microservices | Lean, cohesive deployment with explicit internal boundaries | Must enforce module contracts and avoid coupling |
| ADR-0002 | 2026-12-18 | Treat this directory as durable DIPEP source of truth | APPROVED | Chat-only notes vs repository docs | Durable across sessions and contributors | Keep registers and handoffs current |
| ADR-0007 | 2026-12-18 | Adopt owner-created four-axis execution method for DIPEP delivery | APPROVED | Repeated full acceptance cycles after every small task vs consolidated delivery/testing cycles | Improve delivery speed and reduce repeated acceptance overhead without reducing requirements or quality | Mandatory method in EXECUTION_METHODOLOGY.md; master plan scope, standards, phase gates and acceptance remain authoritative |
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


## 10. Live verification refresh — 2026-12-18

This section supersedes stale assumptions where current GitHub evidence differs. It is a repository/API inspection snapshot, not a claim of local execution.

### 10.1 Branch and documentation state
- Production branch `portfolio` was rechecked at `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`.
- Documentation/work branch `ee/security-ci-foundation` was rechecked at `b7f2993a844ae192a2e086daf92297608eafeeac`.
- The work branch contains the five `docs/DIPEP/` governance documents; its commits are documentation-only. No application source/configuration change was made on this branch in this refresh.
- The production branch does not yet contain the DIPEP documentation because no integration has been approved or performed.

### 10.2 Rechecked production configuration
- `package.json` is at blob `8a55684e5f165a6d296730e18a0fe596c1e5b7e2`; it defines dev/build/start/typecheck scripts only, with no committed lockfile found in the production tree.
- The production package manifest specifies Next.js 15.5.28, React 19.1.2 and TypeScript 5.8.3.
- Both current GitHub workflow files use Node.js 20. Vercel's previously inspected project configuration used Node.js 26.x; revalidate the active deployment project before changing either side.
- `next.config.ts` contains baseline response headers but no CSP implementation in the production snapshot.
- `middleware.ts` handles locale routing and bypasses API/static paths; do not casually replace it when adding security middleware because locale behavior is coupled to request rewrites.
- `app/robots.ts` currently allows `/` globally and publishes the sitemap. Revisit robots policy when private/admin routes are introduced; robots rules are not authorization.
- `app/sitemap.ts` builds localized routes from current static routes, projects and credentials.
- `app/layout.tsx` provides global Person JSON-LD and home-level metadata. Section-specific social metadata must be audited route by route before changes.

### 10.3 PR #40 current reconciliation
- PR #40 remains open, base `portfolio`, head `security/csp-nonce-clean-2026-12`, head SHA `7348304e9bead3bda8ae90d74b59e0e0d3eda27e`.
- Its recorded base SHA is `0c9ef242d219f75d875fed00c1060cd148fa3027`; current production is `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`.
- Current compare reports 9 commits ahead, 2 behind, status `diverged`; GitHub reports `mergeable=false`. Do not merge directly.
- The PR changes seven files: two workflows, `app/layout.tsx`, `middleware.ts`, `next.config.ts`, `package.json`, and `scripts/security-smoke.mjs`.
- On the latest recorded head, dependency audit, Gitleaks, TypeScript validation and production build checks succeeded. The runtime security smoke-test step failed in the `validate` job. The precise failure message still needs to be recovered from the job log.
- Vercel's preview-comments check succeeded, but that is not proof of a visually accessible/SSO-authorized preview or successful CSP compatibility with Credly.
- PR #39 remains an older overlapping security implementation. Reconcile its unique changes against #40 and production; do not merge both.
- PR #26 includes substantial SEO/content changes and claims prior ports of changes from #22–#25. Its claims must be checked against the current production tree and latest PR head; no wholesale merge.
- PR #24 remains open and overlaps content/UI work claimed by #26. Verify current production and PR #26 before deciding whether any unique changes remain.

### 10.4 Revised Phase 0 work remaining
- Recover the exact runtime smoke-test failure from PR #40's job logs.
- Complete a file-level inventory of route groups, shared components, data modules, auth/session/contact endpoints, metadata and CSS/design ownership.
- Reconcile PR #24/#26 against current production at file and feature level, including content ownership.
- Recheck all open PRs and branches at the moment integration is proposed.
- Establish mobile/desktop, Lighthouse/Core Web Vitals and accessibility baselines with reproducible evidence; no numerical baseline is currently recorded here.
- Produce the Phase 0 closeout report and obtain the required next-phase approval.

### 10.5 New quality evidence
| Evidence ID | Task ID | Commit/PR | Quality track | Test/measurement | Environment | Result | Artifact/link | Date |
|---|---|---|---|---|---|---|---|---|
| QE-P0-003 | DIPEP-P0-003 | production 1498ccb4 / docs branch b7f2993a | Architecture / DevOps / Security | Re-read core configuration, workflows, route metadata, robots and sitemap | GitHub API source inspection | PASS WITH LIMITATIONS | Files and blob SHAs recorded in this section | 2026-12-18 |
| QE-P0-004 | DIPEP-P0-002 | PR #40 head 7348304e | Security / Testing / DevOps | Inspect latest recorded check-run conclusions and PR diff | GitHub Actions metadata | PARTIAL — runtime smoke failed | PR #40 checks and jobs; exact failing log line pending | 2026-12-18 |



## 11. Owner-created execution methodology adoption — 2026-12-18

**Decision:** The project owner adopted a project-specific four-axis operating method for all DIPEP work:
**Planning → Design → Implementation → Experimentation & Testing.**

The governing details are in [EXECUTION_METHODOLOGY.md](./EXECUTION_METHODOLOGY.md). This method changes work organization and delivery cadence only; it does not replace or reduce MASTER_PLAN.md.

Implementation is explicitly staged:
1. Engineering structure, environment and required foundations.
2. Complete coding of all tasks in the approved scope.
3. Implementation closeout, integration completeness review and test readiness.

The dedicated test cycle is consolidated:
1. Comprehensive test pass across the integrated scope.
2. One traceable findings report.
3. Organized batch remediation.
4. Comprehensive re-test.
5. Evidence-based phase decision.

Essential early technical guardrails and focused diagnostics remain permitted when needed for safe development. They do not become repeated full acceptance campaigns after each small task.

### Adoption boundaries
- Applies to all DIPEP Phases 0–12 and future sessions.
- The master plan remains authoritative for requirements, standards, quality weights, security/privacy controls, phase deliverables and acceptance.
- Existing approval gates for implementation, integration and production deployment remain unchanged.
- No application source code, runtime configuration, production branch, merge or deployment was changed by this documentation adoption.
- Current adoption state: documentation implemented and remotely re-read; not merged into production.


## 12. Live verification refresh — 2026-12-19

This refresh records newly recovered evidence from GitHub. It is a source/API inspection and workflow-log review; it is not a local execution or a merge.

### 12.1 Current branch comparison
- Comparing `portfolio` with `ee/security-ci-foundation` reports the work branch as 10 commits ahead and 0 behind, with merge base `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`.
- The comparison reports six added files, all under `docs/DIPEP/`: `ARCHITECTURE_BLUEPRINT.md`, `CHANGE_CONTROL_AND_HANDOFF.md`, `EXECUTION_METHODOLOGY.md`, `EXECUTION_REGISTERS.md`, `MASTER_PLAN.md` and `README.md`. No application source/configuration files appear in this comparison.
- The known methodology-adoption commit `ef40c0b434d224a0895fe513899145cd5eb34cb7` exists and changes the registers only. Do not treat this as a freshly verified branch HEAD unless the branch ref is queried directly.
- The production branch remains the baseline SHA returned by the current compare: `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`.
- No merge, deployment, branch deletion or production-setting change was performed.

### 12.2 Open PR inventory refresh
- PR #40 remains open: [Add CSP nonce security and automated runtime checks](https://github.com/arfat-alkamly/arfat-alkamly-portfolio/pull/40).
- PR #39 remains open and overlaps the older security implementation; do not combine it wholesale with #40.
- PR #26 and PR #24 remain open and require file/feature-level reconciliation and content-ownership checks; do not merge either wholesale.
- A separate automated draft PR #1 from Vercel is also open and must be assessed independently against the currently deployed dependency state.
- PR #38, #41 and #42 remain recorded as merged work to preserve; do not duplicate their changes.

### 12.3 PR #40 — recovered runtime smoke-test failure
- Inspected workflow run `50143662315` (Portfolio CI run 85) for head commit `7348304e9bead3bda8ae90d74b59e0e0d3eda27e`.
- TypeScript validation and the production build completed successfully. The Security checks workflow run `50143662447` completed successfully.
- The failing step was the local runtime security smoke-test readiness gate, before `scripts/security-smoke.mjs` could run.
- The workflow starts `next start`, then performs up to 30 readiness attempts using curl with a 3-second maximum and a 2-second sleep. The job log shows repeated connection/time-out responses; the Next.js server reported `Ready` at approximately 19:57:51Z, immediately after the final failed readiness attempt at approximately 19:57:49Z. The shell then exited with code 1.
- Classification: CI startup/readiness timeout race on a constrained runner. This log does **not** establish that the security assertions themselves failed, because the smoke-test script was not reached. It also does not prove that the CSP/runtime behavior is correct.
- The latest known PR head commit already extended the readiness window, but the recorded run still failed at the readiness gate. A future correction should use a bounded deadline with adequate measured headroom, quiet polling, explicit process-health diagnostics and cleanup. Do not make the polling unbounded.
- PR #40 remains diverged from production: comparing current `portfolio` with commit `7348304e9bead3bda8ae90d74b59e0e0d3eda27e` reports 9 commits ahead, 2 behind, merge base `0c9ef242d219f75d875fed00c1060cd148fa3027`, and seven changed files. It is not safe to merge directly.
- Required next action: reconcile the security changes onto a current production-based branch, correct the CI readiness gate, then run the required checks and verify CSP compatibility (including Credly) on an accessible preview. No merge approval exists.

### 12.4 Scope sequencing clarification
- Owner direction in the current session: defer implementation of the private administration dashboard and its authentication system until their planned phases. This does not remove those requirements from DIPEP Master Plan sections 2, 6, 7 or phases 5–6; it means they are not an active implementation scope during Phase 0.
- Continue Phase 0 baseline/reconciliation work. Do not provision a database, storage provider, authentication service or admin UI during this audit.

### 12.5 Revised Phase 0 task state
- `DIPEP-P0-002`: IN_PROGRESS — live PR inventory refreshed; PR #40 failure classified; PR #39/#24/#26 and Vercel PR #1 still require reconciliation.
- `DIPEP-P0-003`: IN_PROGRESS — documentation/work branch comparison and PR #40 file scope inspected; full production source/route/config/dependency inventory remains incomplete.
- `DIPEP-P0-004`: NOT_STARTED — reproducible mobile/desktop, Lighthouse/Core Web Vitals and accessibility baselines remain outstanding.
- `DIPEP-P0-005`: NOT_STARTED — Phase 0 closeout depends on P0-002 through P0-004.

### 12.6 New quality evidence
| Evidence ID | Task ID | Commit/PR | Quality track | Test/measurement | Environment | Result | Artifact/link | Date |
|---|---|---|---|---|---|---|---|---|
| QE-P0-005 | DIPEP-P0-002 | PR #40 head 7348304e / run 50143662315 | Testing / DevOps | Inspect failed runtime smoke-test job steps and full job log | GitHub Actions | ROOT CAUSE IDENTIFIED — readiness race | PR #40; commit 7348304e; workflow run 50143662315 | 2026-12-19 |
| QE-P0-006 | DIPEP-P0-002 | portfolio vs ee/security-ci-foundation | Architecture / DevOps | Compare branch ancestry and changed-file inventory | GitHub API | PASS WITH SCOPE LIMITATION | Six added DIPEP documents; 10 commits ahead, 0 behind | 2026-12-19 |

### 12.7 Remaining Phase 0 actions
1. Complete production file-level inventory: route groups, shared components, data modules, API/auth/session/contact handlers, metadata, robots/sitemap, CSS/design ownership, dependencies and workflows.
2. Compare PR #39 and #40 file-by-file and identify unique safe changes; do not merge either directly.
3. Compare PR #24 and #26 against production and each other, validating every project/content ownership claim.
4. Inspect Vercel PR #1 against current production dependencies and the current deployment state.
5. Establish reproducible responsive, performance and accessibility baselines.
6. Publish the Phase 0 closeout report and request Gate B closeout / Phase 1 start approval.


## 13. Production source inventory and legacy PR reconciliation — 2026-12-19

This section records a bounded source/API inventory of the current `portfolio` branch. The verified production branch ref remained `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a` at inspection time. The documentation work branch ref before this update was `a1919623ac3ed2eeb411f0cf9eff690d22f544fd`.

### 13.1 Repository structure and application boundaries
- Repository root contains `.github/`, `app/`, `components/`, `data/`, `docs/`, `lib/`, `public/`, `shiraa-upload/`, `package.json`, `middleware.ts`, `next.config.ts`, `postcss.config.js`, `tailwind.config.ts` and `tsconfig.json`.
- App Router route groups present: home, about, AEGIS-TITAN legacy routes, API, contact, credentials, CV, labs, organizations/EduNivora, projects, research and skills.
- API routes present: Google OAuth start/callback, contact-session GET/DELETE and contact form POST.
- Shared components include contact form, credentials center/directory, language styles, site header/footer and AcademicOS showcase.
- Data modules include credentials, labs directory, labs, projects and skills. Supporting libraries include Google/contact auth, SEO and structured data.
- Public assets include profile/founder images, project imagery/artwork and certificate previews/documents. The `shiraa-upload/` folder contains source screenshots and a README; preserve it and do not assume those images are production-ready public assets.
- The global stylesheet `app/globals.css` is approximately 242 KB in the GitHub contents listing; avoid broad CSS refactors during foundation work.

### 13.2 Production framework, build and CI baseline
- `package.json` blob `8a55684e5f165a6d296730e18a0fe596c1e5b7e2`: Next.js `15.5.28`, React/React DOM `19.1.2`, TypeScript `^5.8.3`, Tailwind `^3.4.17`, and lucide-react `^0.468.0`.
- Scripts are `dev`, `build`, `start` and `typecheck`; no committed lint, unit-test, integration-test or E2E scripts are defined in this manifest.
- No `package-lock.json` appears in the current production root listing. CI currently uses `npm install --no-audit --no-fund`, so dependency resolution is not locked by a committed npm lockfile.
- `.github/workflows/portfolio-ci.yml` uses Node.js 20 and runs install, TypeScript validation and production build. `.github/workflows/build.yml` is also present and requires a separate workflow review.
- `next.config.ts` blob `09cd8178cb06c2b292b39a18f15325555f5644f4` configures image formats, constrained build workers and baseline response headers: HSTS, nosniff, frame denial, referrer policy and permissions policy. No CSP is configured in this production snapshot.
- `middleware.ts` blob `2c73ca5aea1ab3e8d7f6dee300f4a429cdffed2a` handles locale routing/cookies and explicitly bypasses API, Next static assets, dotted paths and well-known paths. Preserve this behavior when evaluating security middleware.

### 13.3 Public metadata, indexing and private-route baseline
- `app/robots.ts` blob `729d2f30d906587a3cb3c15a5f052daaeb0f5e21` currently allows `/` globally and advertises the sitemap. This is a crawler policy, not an authorization boundary.
- `app/sitemap.ts` blob `a96ab1e5e099dd925aa4ceb50f548ecf07d4c9b7` builds Arabic/English URLs for static sections, projects and credentials. `/llms.txt` is not present in production.
- `app/layout.tsx` blob `990fe96b660b9568114a820886e5d2c619c5360c` contains global Person JSON-LD and site metadata. Section-level social metadata remains a route-by-route audit item.
- No admin route, CMS, database/ORM, object-storage adapter or administrative content CRUD is present in production.
- The existing Google OAuth/contact session is for contact-form identity verification, not administration. It uses a signed `contact_session` cookie and supporting Redis rate-limit integration. Do not reuse or relabel it as an admin identity system without a separate threat model and design.
- Current AEGIS legacy paths `/aegis-titan`, `/architecture`, `/modules`, `/operations` and `/roadmap` redirect to the approved project profile. The current project data describes AEGIS-TITAN at a high level and intentionally has no public stack details. Preserve this privacy boundary.

### 13.4 PR reconciliation — current exact refs
| PR | Head branch / SHA | Base SHA | Comparison to current production | Changed files | Current disposition |
|---|---|---|---|---:|---|
| #40 | `security/csp-nonce-clean-2026-12` / `7348304e9bead3bda8ae90d74b59e0e0d3eda27e` | `0c9ef242d219f75d875fed00c1060cd148fa3027` | 9 ahead / 2 behind; diverged | 7 | Do not merge directly; recover readiness race and rebase/port selectively |
| #39 | `security/csp-dependency-secrets-tests-2026-12` / `b05c2d58e0f86c12df8394d61bae252f51da370b` | `0c9ef242d219f75d875fed00c1060cd148fa3027` | 24 ahead / 4 behind; diverged | 8 | Overlapping but not identical to #40; compare security/session changes semantically |
| #26 | `technical-seo-opsec-2026-11` / `0aeed89646aa603d32f43823041de7d40b91d693` | `be6fd0655c854583e3ee9e889576fb11df375049` | 65 ahead / 96 behind; diverged | 30 | No wholesale merge; validate metadata, project ownership and content against current production |
| #24 | `credentials-accessibility-mobile-2026-11` / `88099fabb4203b034c0cbf33f609cb218660d834` | `be6fd0655c854583e3ee9e889576fb11df375049` | 5 ahead / 96 behind; diverged | 5 | UI improvements may be candidates for selective port only after current design comparison |
| #1 | `vercel/react-server-components-cve-vu-eb33c1` / `982db0d9b337ae4841722a17623bb552604996d4` | `536f390eaca9639c6254257c886906b3f7ac8944` | Historical base; not reconciled | 2 | Draft bot PR is stale relative to current production dependency versions; verify advisory/fixed versions before any action |

### 13.5 Specific reconciliation observations
- PR #39 and #40 both alter middleware/CSP and CI security checks, but they are not a clean linear stack: comparing their branch refs reports divergence (24 commits ahead and 11 behind from the #40 branch perspective). PR #39 additionally changes `app/api/auth/session/route.ts`; this must be reviewed separately from the nonce/CSP implementation.
- PR #40's CSP changes must be reviewed against the existing locale rewrite behavior, Next.js script nonce propagation, Credly embeds, API/static bypass behavior and response headers. A green security workflow does not establish CSP compatibility or full authorization safety.
- PR #26 adds `llms.txt`, structured-data/SEO helpers, a 17-record lab directory and a 13-proposal research dataset on its historical branch. It also changes identity metadata and project-detail rendering. Validate every public identity claim, role, URL, project count and data record against owner-approved source facts before selectively porting anything.
- PR #26's `robots.ts` disallows `/api` and `/_next/`; this is crawler guidance only and must not be described as access control.
- PR #24's unique changes include first-certificate eager loading, mobile active-navigation centering and credential contrast/description refinements. PR #26 also changes several credential files, so inspect the final production result before deciding whether any PR #24 change is still missing.
- PR #1 proposes Next.js `15.5.9` and React `19.1.1`, while current production is Next.js `15.5.28` and React `19.1.2`. Do not merge its old dependency snapshot; verify the relevant advisory against current resolved dependencies and select a current patched version if needed.

### 13.6 Revised Phase 0 state
- `DIPEP-P0-002`: IN_PROGRESS — exact PR refs and branch comparisons refreshed; PR #39/#40 security overlap and PR #24/#26 content overlap are now bounded, but full semantic reconciliation remains.
- `DIPEP-P0-003`: IN_PROGRESS — repository structure, route groups, major data/services, framework, middleware, metadata, robots/sitemap, auth/contact endpoints and workflow inventory partially recorded. Full per-route metadata/CSS/component ownership and dependency review remain.
- `DIPEP-P0-004`: NOT_STARTED — reproducible mobile/desktop, Lighthouse/Core Web Vitals and accessibility baselines remain outstanding.
- `DIPEP-P0-005`: NOT_STARTED — Phase 0 closeout still depends on P0-002 through P0-004.

### 13.7 New quality evidence
| Evidence ID | Task ID | Commit/PR | Quality track | Test/measurement | Environment | Result | Artifact/link | Date |
|---|---|---|---|---|---|---|---|---|
| QE-P0-007 | DIPEP-P0-003 | production `1498ccb4` | Architecture / Security / SEO / DevOps | Inventory repository root, App Router groups, APIs, data, components, libs, middleware, metadata, robots, sitemap, workflows and dependencies | GitHub API source inspection | PARTIAL — bounded inventory | File paths and blob SHAs in this section | 2026-12-19 |
| QE-P0-008 | DIPEP-P0-002 | PRs #39/#40/#24/#26/#1 | Security / Content Integrity / DevOps | Compare exact branch refs, ancestry, changed-file sets and selected patches | GitHub API | PARTIAL — dispositions recorded; semantic review remains | PR links and SHA table in this section | 2026-12-19 |



## 14. Route-level metadata and content-ownership inventory — 2026-12-19

### 14.1 Route metadata findings
The following production route files were inspected at branch `portfolio`:
- `app/page.tsx` blob `e9de09e19db4e93b1d21e38f887c620ce9f951dd`.
- `app/about/page.tsx` blob `cf056f7b0f5913f9b0520bdfe8bf320365b89b65`.
- `app/contact/page.tsx` blob `6112b992be0a377892942b358c63342f74e44ccf`.
- `app/credentials/page.tsx` blob `d4016ebc1ba94405764fb0a1919bf2f91eac35d4`.
- `app/cv/page.tsx` blob `55d331a8c2c95123fa8575d8096471af87b8168d`.
- `app/labs/page.tsx` blob `6b97a7ca8d858bb5b7aa9e6cc112611fab778535`.
- `app/organizations/edunivora/page.tsx` blob `5a489876ea12f6054339a63d2a70e34326093cbb`.
- `app/projects/page.tsx` blob `6198f16b557dfc2c28d61d4402ed04fde0cf3cd8`.
- `app/projects/[slug]/page.tsx` blob `97152ca2317ed0a4946c339b6d9a05d12908ab36`.
- `app/research/page.tsx` blob `d4251beea4fb3eaac4ce4ceccb500fad7bf5289a`.
- `app/skills/page.tsx` blob `e93f63cc51f12d62ab144121984c7812c40c8ccd`.

Observations:
- Most sections provide localized title, description and canonical/language alternates through `localizedAlternates`.
- About and EduNivora have some route-specific Open Graph metadata; several other section routes do not define complete route-specific Open Graph/Twitter metadata in their page metadata.
- This supports the existing audit finding that some social previews can inherit global/home metadata. Complete the route-by-route metadata matrix before changing SEO.
- Metadata functions read the locale cookie. Verify that crawlers requesting explicit `/ar` and `/en` URLs receive deterministic language-appropriate metadata independent of stale browser cookies; the existing locale rewrite and cookie behavior must be tested together.
- No metadata implementation changes were made.

### 14.2 Content ownership and duplication findings
- Projects are represented in `data/projects.ts`; project details and presentation logic also live in `app/projects/[slug]/page.tsx` and related route components.
- Credentials are available through `data/credentials.ts`, but `app/cv/page.tsx` also contains its own credential list and identifiers. This is a potential source-of-truth duplication to resolve in Phase 1 without changing current public output.
- Research proposal records are currently declared inline in `app/research/page.tsx`, rather than consumed from a dedicated normalized content module.
- Labs use a dedicated `data/labs-directory.ts` module and page-specific Arabic/English explorer components.
- Skills use a dedicated data module and separate localized explorer components.
- The homepage and several section routes contain substantial presentation/data logic in route files. Phase 1 should define ownership boundaries and a controlled content model before any data migration.
- No data extraction, refactor or public-content edit was performed.

### 14.3 CSS and UI ownership map (initial)
- Global styles: `app/globals.css` and `components/LanguageStyles.css`.
- Home: `app/home.css`.
- About: `app/about/about-theme.css`.
- Contact: `app/contact/contact-theme.css` and `app/contact/contact.module.css`.
- Projects: `app/projects/projects.css`.
- Labs: `app/labs/labs-theme.css`.
- Research: `app/research/research-theme.css`.
- Skills: `app/skills/skills-theme.css`.
- CV: CSS module under `app/cv/`.
- EduNivora: stylesheet under `app/organizations/edunivora/`.
- Certificates currently use shared/global styling in addition to their components; inspect exact selectors before any scoped change.
- This is an initial ownership map, not a full CSS dependency graph. Preserve the approved Projects and Certificates presentation patterns and avoid broad styling changes.

### 14.4 Identity and security boundary clarifications
- The current `/api/auth/google`, callback and `/api/auth/session` endpoints support Google-based contact-form identity verification. The `contact_session` is a 30-minute signed cookie; it is not an administrator account or admin authorization mechanism.
- Contact rate limiting uses an Upstash Redis REST adapter. Required environment-variable names are referenced in code; secret values were not read or copied.
- Existing AEGIS-TITAN legacy subroutes redirect to the public project profile. The public project record has an intentionally abstract description and an empty public technology stack. Preserve this restriction.
- The public website's existing security headers do not include CSP. CSP work remains isolated to the unresolved security PR reconciliation and must not be assumed active in production.

### 14.5 Phase 0 status after route review
- `DIPEP-P0-003` remains IN_PROGRESS. The route-level metadata and content-source inventory is materially improved, but the full dependency, CSS selector, media, route behavior and environment configuration inventory is not complete.
- `DIPEP-P0-002` remains IN_PROGRESS. Exact ancestry and changed-file sets are known for the identified PRs, but security and content diffs still need full semantic reconciliation.
- `DIPEP-P0-004` remains NOT_STARTED. No new Lighthouse, Core Web Vitals, mobile-device or formal accessibility measurement was run in this source-inspection pass.
- `DIPEP-P0-005` remains NOT_STARTED. No Phase 0 closeout or Phase 1 start approval is claimed.

### 14.6 New quality evidence
| Evidence ID | Task ID | Commit/PR | Quality track | Test/measurement | Environment | Result | Artifact/link | Date |
|---|---|---|---|---|---|---|---|---|
| QE-P0-009 | DIPEP-P0-003 | production `1498ccb4` | SEO / Content Integrity | Inspect localized metadata implementations across 11 primary routes | GitHub API source inspection | PARTIAL — metadata gaps identified | Route/blob list in section 14.1 | 2026-12-19 |
| QE-P0-010 | DIPEP-P0-003 | production `1498ccb4` | Architecture / Data Integrity | Trace projects, credentials, research, labs and skills content ownership | GitHub API source inspection | PARTIAL — duplication points identified | Source modules and route files in section 14.2 | 2026-12-19 |



## 15. Detailed legacy PR semantic reconciliation — 2026-12-19

### 15.1 PR #26 — verified overlap and regressions
- `data/labs-directory.ts` on PR #26 has the exact same blob SHA as production (`6c0f7eee09ac93a130b35208b134aeb800f20003)). The 17-lab directory is already present in production; do not re-import or recreate it.
- PR #26's `data/research-proposals.ts` contains 13 proposal titles matching the 13 records currently embedded in `app/research/page.tsx`. The extraction into a dedicated data module may be a future Phase 1/3 refactor, but the records must be compared field-by-field before porting; no new research records should be added merely because the old PR contains the extracted file.
- PR #26's `app/llms.txt/route.ts` does not exist in production. Its draft includes identity/name and professional-role metadata that must be checked against owner-approved public identity facts before publication. Do not expose or infer additional personal data.
- PR #26's `app/sitemap.ts` is not a safe replacement: its patch removes the current credential-detail entries and the EduNivora organization route from the sitemap. Current production includes both. Any future sitemap refactor must preserve every approved localized URL and alternate.
- PR #26's credential page is based on the older `CredentialsPageEnglish`/direct-preview structure. Production now uses `CredentialsCenter` and `CredentialsDirectory`; wholesale replacement would discard the current data-driven center architecture and the user's approved current presentation.
- PR #26's `SiteHeader.tsx` predates the current navigation and omits the EduNivora organization link that exists in production. Do not replace the current header with the PR version.
- PR #26 therefore remains a source of selectively reusable ideas, not an integration candidate. The exact lab dataset is already integrated; research extraction, SEO/JSON-LD and `llms.txt` require separate scoped decisions and current-branch design.

### 15.2 PR #24 — stale UI implementation
- PR #24's credential-page changes target the older direct-rendered credential implementation. Current production routes through `CredentialsCenter` and `CredentialsDirectory`.
- PR #24's proposed header uses an older link set that omits the current EduNivora organization route. Its header patch must not replace the current navigation.
- Its first-certificate eager-loading and mobile active-link centering ideas may be evaluated independently against the current implementation, but no change is required or authorized merely because it exists in the old PR.
- Preserve the current Certificates presentation. Do not merge or cherry-pick the old page/CSS wholesale.

### 15.3 PR #39 versus production and PR #40
- PR #39 modifies `app/api/auth/session/route.ts` to add same-origin validation on DELETE and strengthen no-store headers. Production already imports `sameOrigin` and rejects invalid DELETE requests with HTTP 403; this part is already present and must not be duplicated.
- PR #39 and #40 share CSP/middleware/CI/package areas but have diverged histories. Treat each patch as a source of candidate changes only; reconcile against current production rather than merging either historical branch.
- PR #40's nonce propagation into the root JSON-LD script and `poweredByHeader: false` are candidate security changes. The middleware port must preserve production's `localeRequestHeaders` behavior, including the updated locale cookie and `x-portfolio-locale` forwarding. The PR's original base is two commits behind production, so a mechanical port can regress locale-aware rendering.
- PR #40's runtime smoke assertions include session no-store, anonymous session state, same-origin rejection for logout and contact. These are focused checks, not a complete authorization, CSRF, CSP compatibility or security acceptance suite.
- The #40 workflow's dependency audit and Gitleaks checks passed in the inspected run, but the local runtime smoke job never reached the assertion script because readiness polling expired.

### 15.4 Vercel PR #1
- The draft PR changes only `package.json` and adds a lockfile based on Next.js `15.5.9` and React `19.1.1`; production currently pins Next.js `15.5.28` and React `19.1.2`.
- The draft is not an acceptable direct dependency update. Verify the advisory and current patched release against the current production dependency graph, then create a current lockfile/toolchain plan as a separate approved task.

### 15.5 Integration disposition
- PR #39: NOT APPROVED — overlapping, diverged and partly duplicate with production.
- PR #40: NOT APPROVED — useful security candidates, but diverged and CI runtime smoke gate currently fails before assertions.
- PR #26: NOT APPROVED — very stale, content/metadata identity needs validation, and its sitemap/header/credential changes would regress current production.
- PR #24: NOT APPROVED — stale credential/header implementation; only isolated ideas may be reconsidered.
- PR #1: NOT APPROVED — historical dependency versions; no direct merge.
- No PR was merged, closed, rebased, retargeted or modified during this reconciliation.

### 15.6 Updated Phase 0 task state
- `DIPEP-P0-002`: IN_PROGRESS — semantic review has established concrete no-merge dispositions and identified already-integrated PR content; remaining work is exact security candidate reconciliation and current CI/preview verification.
- `DIPEP-P0-003`: IN_PROGRESS — production structure, metadata, content ownership and legacy route interactions are partially mapped; media inventory, full dependency analysis and configuration/environment map remain.
- `DIPEP-P0-004`: NOT_STARTED — no new live browser, mobile, performance or accessibility measurement was run.
- `DIPEP-P0-005`: NOT_STARTED — Phase 0 cannot close until P0-002, P0-003 and P0-004 have evidence-backed outcomes.

### 15.7 New quality evidence
| Evidence ID | Task ID | Commit/PR | Quality track | Test/measurement | Environment | Result | Artifact/link | Date |
|---|---|---|---|---|---|---|---|---|
| QE-P0-011 | DIPEP-P0-002 | PR #26 vs production | Content Integrity / SEO / UX | Compare labs data blob, research proposal titles, sitemap routes, credential architecture and navigation | GitHub API source inspection | PARTIAL — exact duplicates and regressions identified | PR #26 patches and production blob/path comparisons | 2026-12-19 |
| QE-P0-012 | DIPEP-P0-002 | PR #24 vs production | UX / Regression | Compare current credentials center/header against legacy PR implementation | GitHub API source inspection | PARTIAL — stale replacement risk identified | PR #24 patches and production component files | 2026-12-19 |
| QE-P0-013 | DIPEP-P0-002 | PR #39/#40 vs production | Security / Architecture | Compare session route, middleware, CSP, nonce propagation and workflow assertions | GitHub API source inspection | PARTIAL — already-integrated and porting risks identified | PR #39/#40 patches and production files | 2026-12-19 |

