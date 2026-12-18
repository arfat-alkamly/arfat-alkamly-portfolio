# DIPEP — Engineering Workflow & Productivity System

**Status:** Proposed operational standard for owner review; documentation-only addition.
**Applies to:** All DIPEP workstreams, phases, branches and future sessions.
**Authority:** Subordinate to MASTER_PLAN.md, PHASE_EXECUTION_SPECIFICATIONS.md, EXECUTION_METHODOLOGY.md, approved ADRs and owner gates.
**Purpose:** Increase delivery throughput and reduce avoidable tool/context overhead without reducing scope, quality, verification or approval controls.

## 1. Operating principles

1. **One source of truth:** repository documents and live GitHub state govern. Chat is the coordination interface, not the task ledger.
2. **Inspect before acting:** refresh branch HEAD, changed files, task status, open PRs, CI and relevant deployment state before each work session.
3. **Plan once, execute in coherent batches:** avoid repeatedly rediscovering context or reopening closed work.
4. **Bounded changes, complete verification:** keep each change set focused, but test every affected consumer and cross-surface.
5. **Parallelize only independent work:** only after contracts, ownership, branch boundaries and integration sequence are explicit.
6. **Automate repeatable checks:** prefer deterministic scripts and CI; reserve browser/manual review for visual, interaction and real-world behavior.
7. **Evidence over assertion:** every VERIFIED, INTEGRATED, DEPLOYED and ACCEPTED state needs corresponding evidence and approval.
8. **No false speed:** never skip impact analysis, security/privacy review, required tests, conflict resolution or owner gates.

## 2. Standard task lifecycle

Every task follows this sequence:

1. **Retrieve context:** read governing documents relevant to the task and inspect live repository state.
2. **Define the task contract:** stable task ID, goal, scope/non-scope, dependencies, affected surfaces, acceptance criteria, evidence and rollback approach.
3. **Impact analysis:** map files, routes, components, APIs, data, dependencies, configuration, runtime and consumers. Apply the mandatory stop rule in EXECUTION_METHODOLOGY.md.
4. **Choose the smallest safe work package:** split tasks if ownership, dependencies or verification are unclear.
5. **Prepare workspace:** confirm branch/base SHA, clean working state, environment and tools. Never work directly on protected production.
6. **Implement:** follow approved design/contracts; avoid unrelated refactoring and unapproved dependency/provider changes.
7. **Run fast guardrails:** targeted type, lint, unit, schema and security checks appropriate to the change.
8. **Review the diff:** inspect the complete patch for scope drift, secrets, accidental deletions, accessibility/localization issues and generated-file noise.
9. **Verify affected consumers:** test the changed unit plus identified consumers and relevant Arabic/English, RTL/LTR, mobile/desktop and shared-layout surfaces.
10. **Record evidence and status:** update task, risk, decision and quality registers with exact commit, command/tool, environment, result and artifact.
11. **Integrate at a coherent boundary:** open/update a PR, inspect conflicts and CI, review the full diff, then request required owner Gate D approval.
12. **Deploy only under Gate E:** verify intended Vercel project, commit, build, environment and rollback path. Never alter quota-related project settings without explicit approval.
13. **Close and hand off:** state what changed, what did not, test evidence, remaining risks, current SHA, next task and owner decision required.

## 3. Work-package sizing and batching

- **S — focused change:** one bounded defect/improvement, one clear owner, targeted checks.
- **M — coherent module/workstream:** related tasks sharing stable contracts; module-level tests and review.
- **L — phase delivery batch:** completed modules; phase acceptance matrix and cross-module regression.

Rules:
- Do not create a branch/PR for every trivial edit when a coherent task branch is safer and easier to review.
- Do not combine unrelated features, broad refactors and dependency upgrades into one large patch.
- Batch repetitive low-risk edits only when they share a pattern and can be verified systematically.
- Keep security-sensitive, data migration, authentication, privacy-boundary and high-risk changes isolated.
- Freeze a candidate commit before expensive acceptance testing; record its exact SHA so evidence cannot drift.

## 4. Parallel execution model

Parallelism is permitted only after decomposition and stable interfaces.

**Good candidates:** independent documentation sections, isolated UI components with agreed contracts, separate test suites, independent content audits and non-overlapping modules.

**Do not parallelize:** unapproved shared schema/API decisions, edits to the same files, authentication/security boundaries without a single design owner, dependent migrations, or tasks whose requirements are changing.

Before parallel work starts, record:
- Work-package ID and one accountable owner/agent.
- Exact branch and base SHA.
- Files/directories allowed to change and files prohibited.
- Inputs, outputs and shared contracts.
- Required tests/evidence.
- Integration order and conflict-resolution owner.

Each stream must use an isolated branch/worktree where supported. Integrate serially through reviewed PRs. If isolation or branch ownership cannot be guaranteed, execute sequentially. Never assume multiple agents/background workers are available; use them only when the connected environment explicitly exposes them.

## 5. Tooling strategy — use the right tool for the job

| Tool / capability | Best use in DIPEP | Efficiency rule / boundary |
|---|---|---|
| **GitHub connector** | Inspect branches, commits, files, PRs, reviews and CI; create branches and commits | Primary repository control plane. Reuse exact SHAs and paths. Verify every write. No production merge without Gate D. |
| **GitHub Actions / CI** | Repeatable typecheck, lint, unit, integration, build and security gates | Deterministic checks and dependency caching. Change CI only in an approved scope. |
| **Vercel** | Deployment status, build logs, project/production verification and approved previews | Respect the primary project and existing quota controls. Never re-enable duplicate previews or change settings without approval. |
| **TinyFish browser** | Real-browser navigation, interaction checks, rendered-page inspection | Use for observable behavior, not as a substitute for source review or automated suites. Record routes, viewport and steps. |
| **Firecrawl** | Targeted current documentation, vendor/API references and technical comparisons | Search only when decisions depend on current external facts. Prefer official documentation; record version/date. |
| **Python / container** | Data inspection, asset inventories, report generation and reproducible analysis | Use for bulk/repetitive work; retain commands and artifacts. |
| **Figma** | Complex interface exploration and shared editable design specifications | Use when design ambiguity or multi-screen coordination justifies it. |
| **Canva** | Editable visual collateral when specifically needed | Not a substitute for product UI implementation or source-controlled design tokens. |
| **DIPEP documents/registers** | Requirements, ADRs, tasks, threat model, quality evidence and handoffs | Update at the point of decision/change; never leave critical state only in chat. |

### Tool selection shortcut

- Repository facts or edits → GitHub.
- Current external technical fact → Firecrawl or official source.
- Real browser behavior → TinyFish.
- Deployment/build state → Vercel and CI.
- Data/asset batch inspection → Python/container.
- Shared editable visual exploration → Figma.
- Editable communication collateral → Canva.

Do not invoke every connected tool for every task. Use the smallest toolchain that can prove the acceptance criteria.

## 6. Recommended engineering toolchain

Adopt only after inspecting the project, evaluating compatibility and receiving required phase/gate approval:

- **Reproducible packages:** one committed lockfile and deterministic install (npm ci only if npm is confirmed).
- **Static quality:** TypeScript checks, ESLint and formatting checks with consistent scripts.
- **Automated tests:** unit/component tests for logic and UI; integration tests for module/data contracts; end-to-end browser tests for critical public and owner journeys.
- **Accessibility:** automated axe-based checks plus keyboard, focus, semantic and manual WCAG 2.2 AA review. Automated scans alone do not prove conformance.
- **Security:** dependency and secret scanning, static analysis, safe configuration checks, authorization tests and threat-driven cases. Evaluate CodeQL, Semgrep, Dependabot or equivalent only after compatibility/overlap review.
- **Performance:** Lighthouse CI or equivalent for repeatable lab checks, plus field/Core Web Vitals evidence when real-user data exists. Lab scores are not field results.
- **Browser coverage:** Playwright or equivalent for repeatable critical journeys; TinyFish/manual inspection complements it.
- **Observability:** privacy-aware error/performance monitoring only after data minimization, retention and access controls are designed and approved.
- **Release safety:** PR checks, immutable candidate SHA, deployment verification, rollback instructions and post-deploy smoke tests under Gate E.

These are recommendations, not claims that tools are installed, configured, licensed or approved. Do not add dependencies or external services merely because they appear here.

## 7. Test selection matrix

| Change risk / boundary | Minimum verification before progression |
|---|---|
| Documentation-only | Markdown/link checks, requirement/status consistency and authority review |
| Isolated UI/style | Typecheck/lint, component checks where available, affected route render, keyboard/focus and responsive checks |
| Shared component/global CSS | All importing routes, both languages/directions, mobile/desktop and visual regression where available |
| API/data/schema | Contract tests, validation, authorization/privacy checks, migration compatibility and affected readers/writers |
| Authentication/security | Threat-model review, negative/abuse cases, authorization/session tests and secret/config checks; blocking findings stop progression |
| Dependency/build/CI/config | Lockfile consistency, clean install, relevant pipeline, runtime/deployment compatibility |
| Phase integration | Cross-module contracts, critical journeys, localization and applicable accessibility/security/performance regression |
| Production release | Gate E approval, exact commit/environment confirmation, deployment health, smoke tests and rollback readiness |

A test may be skipped only with a recorded reason and status such as NOT_APPLICABLE, DEFERRED or BLOCKED. Never represent it as PASS.

## 8. Time and context efficiency

- Start with a short **state refresh**, not full rediscovery: latest branch/HEAD, active task, dependencies, changed files, PR/CI and next acceptance boundary.
- Read full governing documents at a new workstream/session; during uninterrupted work, revisit relevant sections while retaining all mandatory rules.
- Maintain a compact task brief: objective, scope, affected files, acceptance criteria, current SHA and next action.
- Use one authoritative task register; avoid competing status lists without a synchronization rule.
- Prefer one well-scoped metadata retrieval over repeated calls; parallelize independent read-only retrievals.
- Do not parallelize writes to the same file or dependent GitHub operations. Fetch latest blob SHA before sequential updates.
- Avoid broad searches when exact file, commit or tool is already known.
- Turn stable repeatable commands into repository scripts/docs.
- Ask the owner only for genuine product, risk, provider or permission decisions. Do not ask again for documented facts.
- At handoff, provide a complete copyable continuation brief with exact state and next steps.

## 9. Definition of ready and done

**Ready:** task ID exists; requirements/dependencies clear; impact map complete; branch/base known; contracts/approvals exist; acceptance/evidence defined; rollback understood.

**Implemented:** change exists and diff is reviewed.

**Verified:** required checks passed on the exact candidate SHA, with recorded evidence.

**Integrated:** approved PR merged into intended target and post-merge checks pass.

**Deployed:** exact approved commit is running in intended environment and deployment health is checked.

**Accepted:** owner acceptance criteria and required gate are explicitly satisfied.

Never collapse these states into a single "done".

## 10. Session operating checklist

### Start
- [ ] Read current status and mandatory governing docs.
- [ ] Refresh branch, HEAD, working tree, PR and CI state.
- [ ] Select one next task and confirm dependencies/approval.
- [ ] Define impact, acceptance evidence and rollback.

### During
- [ ] Keep changes bounded and traceable.
- [ ] Run fast checks at meaningful change boundaries.
- [ ] Review complete diff and affected consumers.
- [ ] Record decisions and blockers immediately.

### Finish
- [ ] Verify exact commit and relevant tests.
- [ ] Update task/evidence/risk registers.
- [ ] State what changed and what was intentionally untouched.
- [ ] Record next task and owner decisions.
- [ ] Do not merge/deploy without separate approval.

## 11. Current DIPEP application

- Phase 0 remains ACCEPTED/CLOSED through Gate B.
- Phase 1 remains planning/design only; P1-001 is IN_PROGRESS, P1-002 and P1-003 are NOT_STARTED.
- Gate C is required before implementation.
- This workflow does not authorize application implementation, database/storage provisioning, authentication/CMS implementation, production setting changes, merge or deployment.
- This document is a proposed operational standard and grants no new permissions.

## 12. Review and evolution

Review this workflow after the first completed DIPEP phase beyond Phase 1, or earlier if measured evidence shows avoidable delay, repeated tool failures or process overhead. Propose changes through documented change control. Optimize cycle time using measured lead time, rework rate, escaped defects, test duration and review latency—not commit count or raw tool-call volume.
