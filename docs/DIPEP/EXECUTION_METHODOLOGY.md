# DIPEP — Owner-Created Execution Methodology

**Status:** Adopted by the project owner as the mandatory operating method for DIPEP  
**Applies to:** All DIPEP phases, workstreams, branches and future sessions  
**Governing plan:** [MASTER_PLAN.md](./MASTER_PLAN.md)  
**Operational registers:** [EXECUTION_REGISTERS.md](./EXECUTION_REGISTERS.md)

## 1. Purpose and authority

This methodology was created by the project owner to organize delivery into larger, coherent work batches and reduce avoidable time loss from repeatedly running full acceptance cycles on tiny pieces of work.

It does **not** replace, reduce, reinterpret or waive the approved DIPEP master plan. The master plan remains authoritative for product vision, scope, engineering requirements, quality tracks, standards, phase outcomes, security, acceptance criteria and approval gates.

This document governs **how the work is organized and sequenced**. If a conflict appears, preserve the master plan's requirements and approval controls; record the conflict and resolve it explicitly rather than silently dropping a requirement.

## 2. Four program-wide work axes

The four axes are applied across the whole program and mapped into every applicable DIPEP phase:

1. **Planning** — establish the complete scope, requirements, task breakdown, dependencies, sequence, acceptance criteria, risks, evidence needs and repository documentation. Work must follow the documented sequence without unrelated scope drift.
2. **Design** — turn the plan into implementable engineering specifications: architecture, module boundaries, contracts, data models, APIs, security model, interfaces, integration design, environments and test strategy.
3. **Implementation** — execute the approved design in coherent batches using the three implementation stages in Section 3.
4. **Experimentation & Testing** — perform planned system-wide verification, report findings, remediate defects and repeat the relevant comprehensive verification cycle.

These are the owner's project-specific operating axes, not a claim of an externally standardized or certified methodology.

## 3. Three implementation stages

Implementation is organized into three sequential stages for each approved delivery scope:

### 3.1 Stage I — Engineering structure and environment

Prepare the approved foundation before feature coding:
- Development/runtime/toolchain and dependency environment.
- Repository and application structure, folders, layers and module boundaries.
- Required containers or execution environments, where justified by the approved architecture.
- Shared contracts, interfaces and integration scaffolding.
- Database/storage foundations and configuration only after their design and approval gates.
- CI/CD, security controls, observability and developer workflow foundations required by the scope.

**Exit output:** a coherent, documented engineering foundation ready for the planned implementation.

### 3.2 Stage II — Complete planned coding

Implement the full set of tasks assigned to the approved scope:
- Write the required application code and supporting configuration.
- Implement modules according to the approved architecture and contracts.
- Connect components in the planned dependency order.
- Preserve existing approved content, design, routes, localization and merged improvements.
- Keep task, decision and change records current.
- Do not claim the scope is verified merely because coding is complete.

**Exit output:** all in-scope implementation tasks are completed or explicitly recorded as blocked/deferred, with code and change traceability.

### 3.3 Stage III — Implementation closeout and test readiness

Before entering the dedicated comprehensive test cycle:
- Review scope completeness against the task registry.
- Check architectural and module-contract conformance.
- Check that planned integrations are connected.
- Review configuration, migrations, documentation and operational readiness.
- Prepare the consolidated test matrix and required environments/data.
- Freeze or identify the exact candidate commit(s) to be tested.

**Exit output:** an integrated implementation candidate and an explicit test-readiness record. This is not yet a VERIFIED or ACCEPTED state.

## 4. Stage-gated testing and remediation cycle

Testing is performed at meaningful completion boundaries, not postponed until the entire program ends and not repeated as a full acceptance campaign after every small task.

1. **Task-level guardrails:** run fast checks appropriate to each change (typecheck, lint when available, targeted unit checks, schema validation, build diagnostics or security checks where risk requires).
2. **Unit/module completion:** when a coherent module or feature is complete, run its focused functional, contract and integration tests before dependent work builds on it.
3. **Phase completion:** at the end of each DIPEP phase, run that phase's acceptance matrix across the affected scope, including relevant regression checks. Record a concise findings report.
4. **Batch remediation:** fix related defects before advancing across dependent boundaries. Keep severity, reproduction, root cause, impact and evidence traceable.
5. **Cross-phase integration:** when multiple phases are connected, run integration/regression tests covering their contracts and data flows.
6. **Program final acceptance:** after all required phases, execute the complete end-to-end system acceptance matrix, then remediate and repeat the failed/affected suites plus required regression coverage.

Do not run expensive, broad test suites repeatedly when a focused test is sufficient. Do not defer a test that is necessary to prove a module safe for dependent work. A phase cannot be marked VERIFIED until its required phase-level evidence exists.

## 5. Practical test selection and efficiency

Choose test scope by change risk and completion boundary:
- Every meaningful code change receives a fast, relevant guardrail before it is accepted into the working branch.
- A completed module receives focused module tests before dependent modules are implemented or connected.
- A completed phase receives its defined acceptance tests once, with failures fixed before progression.
- Shared contracts, authentication, data migrations, privacy boundaries and security-sensitive changes receive immediate targeted tests because waiting would amplify risk.
- Full end-to-end and broad regression runs are reserved for integration milestones and final acceptance.
- Reuse existing passing evidence only when it matches the exact code, environment and test scope; never carry forward stale results as current proof.

This is staged verification, not reduced quality. A skipped test must be explicitly marked not applicable, deferred with rationale, or blocked; it must never be silently treated as passed.

## 6. Mapping to the existing DIPEP phases

The four axes do not replace or renumber DIPEP Phases 0–12. Each DIPEP phase retains its original objective, dependencies, deliverables and acceptance criteria. Its work is organized through the four axes as applicable:

- Planning: define and sequence that phase's complete task scope.
- Design: complete the required specifications and contracts before dependent implementation.
- Implementation: perform Stages I, II and III for the approved scope.
- Experimentation & Testing: execute the consolidated test/remediation/re-test cycle and record acceptance evidence.

Cross-phase dependencies remain binding. A later phase must not begin merely because coding in an earlier phase appears complete; its documented exit criteria and required approvals still apply.

## 7. Scope control, integration and quality safeguards

- The task registry and repository documents remain the source of truth; chat messages alone do not establish completion.
- Do not introduce unrelated work or silently expand the approved scope.
- Do not repeat already completed and integrated work; inspect current branch/PR history first.
- Parallel branches are permitted only when module boundaries, shared contracts, ownership and integration order are stable.
- Preserve the separate approval gates for implementation, integration and production deployment.
- A successful build or focused check does not equal comprehensive verification.
- Keep the DIPEP status distinctions: IMPLEMENTED ≠ VERIFIED ≠ INTEGRATED ≠ DEPLOYED ≠ ACCEPTED.
- Security, privacy, data integrity and critical regressions remain blocking; they cannot be averaged away or postponed merely to preserve speed.
- All standards, quality weights, target metrics and non-fabrication rules in MASTER_PLAN.md remain in force.

## 8. Mandatory instruction for every future session

Before continuing DIPEP work, read README.md, MASTER_PLAN.md, PHASE_EXECUTION_SPECIFICATIONS.md, ARCHITECTURE_BLUEPRINT.md, SYSTEM_DESIGN_CONTRACTS.md, SECURITY_PRIVACY_THREAT_MODEL.md, QUALITY_VERIFICATION_FRAMEWORK.md, EXECUTION_REGISTERS.md and CHANGE_CONTROL_AND_HANDOFF.md.

**Mandatory operating sequence:** Planning → Design → Implementation (Structure/Environment → Complete Coding → Implementation Closeout) → Stage-gated Testing (task guardrails → module tests → phase acceptance) → Consolidated findings → Batch Remediation → Relevant regression/re-test → Evidence-based phase decision. Cross-phase integration and final program acceptance still require broader end-to-end testing.

Do not postpone all tests until the end of the program. Do not run full acceptance suites after every tiny task. Test each coherent module and phase at its completion boundary, fix blocking defects before dependent work, and reserve full-system testing for integration milestones and final acceptance.


## 9. Owner-authorized design improvement scope

The owner has explicitly expanded the improvement authority for the existing Projects and Certificates sections. Their current presentation is not frozen. The engineering team may propose and implement changes that demonstrably improve professional value, visual quality, clarity, accessibility, responsive behavior, content presentation and perceived product maturity.

Permitted improvement areas include:
- Refined section composition, cards, borders, frames, visual hierarchy, spacing, typography, motion and interaction.
- Better project-specific imagery and certificate artwork presentation, with accurate asset-to-record mapping and no fabricated evidence.
- Stronger project and certificate detail pages, including clearer summaries, outcomes, technologies and evidence where verified source material exists.
- Responsive behavior, loading states, image optimization, accessibility and keyboard/touch interaction.
- More coherent visual distinction for flagship work without making other projects appear low quality or diminishing their content.

Mandatory safeguards:
- Improve rather than diminish: do not remove meaningful content, verified credentials, project evidence or useful navigation merely to simplify the interface.
- Preserve factual accuracy, ownership boundaries and privacy restrictions; do not invent screenshots, metrics, endorsements, users, outcomes or technologies.
- A redesign proposal must state the observed problem, intended improvement, trade-offs and verification criteria.
- Review both Arabic/RTL and English/LTR, mobile and desktop; assess the whole section, not a single screenshot.
- Existing visual patterns are a baseline and source of strengths, not a prohibition on thoughtful evolution.
- Implement under the approved DIPEP phase and its change/integration gates; this expanded design authority is not permission to merge or deploy.

## 10. Owner-directed Vercel preview-cost control

The owner explicitly requested that the duplicate Vercel project stop generating preview work to avoid unnecessary quota consumption. The `ar-ab-al` project is retained, but its preview deployments are disabled. The primary `arfat` project remains the active work/production project. Do not delete the duplicate project, remove its domain, pause the primary project, or alter production deployment settings as part of this control. Re-enable previews only on explicit owner request.


## 11. Mandatory change-impact analysis and regression protection

No implementation change may be planned, coded, or accepted in isolation from the parts it can affect. Before changing a file, component, route, API, data contract, style, dependency, configuration, or infrastructure setting, perform and record a change-impact analysis.

Minimum required sequence:

1. **Identify the change boundary:** exact files, modules, routes, shared components, data models, APIs, dependencies, configuration and runtime surfaces involved.
2. **Trace consumers and dependencies:** find direct and indirect imports, shared selectors/tokens, route consumers, localization variants, server/client boundaries, generated metadata, persistence and external integrations.
3. **Assess cross-surface effects:** explicitly check Arabic/RTL and English/LTR, mobile and desktop, shared navigation/layout, projects and credentials, SEO metadata, accessibility, security headers, caching, performance, build/deployment and existing integrations as applicable.
4. **Record risk and test plan:** list likely affected areas, severity/likelihood, compatibility constraints, rollback path and the focused regression tests required.
5. **Implement in a bounded change set:** avoid unrelated refactors; preserve stable contracts and isolate risky changes where practical.
6. **Verify affected surfaces before progression:** run the targeted checks for every materially affected consumer, not only the file directly edited. At phase boundaries, run the phase acceptance set.
7. **Update evidence and dependencies:** record actual outcomes and any newly discovered impact in TASK_REGISTRY, ENGINEERING_DECISIONS, INTEGRATION_REGISTRY and QUALITY_EVIDENCE as applicable.

For CSS and design work, inspect cascade order, specificity, shared tokens, global selectors, dynamic class names and every route/component that consumes the affected styles. For shared components, inspect all importing routes and both locales. For data/API changes, inspect every reader/writer and backward compatibility. For dependency/configuration changes, inspect build/runtime, CI, Vercel, security and deployment effects.

**Stop rule:** if the impact surface is unclear, do not make the change yet. Expand the impact map or split the change into a safer bounded unit. Never assume that a change is local merely because it is made in one file.

This rule is mandatory for all DIPEP work and exists specifically to prevent a fix in one area from silently breaking another.


## 12. Phase-level specification and verification evidence

Every phase must be planned against `PHASE_EXECUTION_SPECIFICATIONS.md` before implementation begins. Convert each applicable work package into granular registry tasks with dependencies, impact boundaries, deliverables, acceptance criteria, test levels and evidence artifacts.

Use `SYSTEM_DESIGN_CONTRACTS.md` for architecture/interface design, `SECURITY_PRIVACY_THREAT_MODEL.md` for threat-informed controls and `QUALITY_VERIFICATION_FRAMEWORK.md` for test selection and evidence quality. These documents elaborate the master plan; they do not authorize implementation, provider provisioning, merge or deployment.

The phase acceptance report must distinguish:
- Implemented work from verified work.
- Verified work from integrated work.
- Integrated work from deployed work.
- Measured results from targets or assumptions.
- Approved decisions from proposed/pending options.
- Closed historical phases from later tasks that address their carryover findings.

A task or phase must not be declared complete merely because its documentation has been written. The specified work and acceptance evidence must exist.


## 13. Engineering workflow and productivity controls

The practical task lifecycle, work-package sizing, safe parallel execution, tool-selection strategy, recommended engineering toolchain, test-selection matrix, session-efficiency rules and ready/done definitions are specified in [ENGINEERING_WORKFLOW_AND_PRODUCTIVITY.md](./ENGINEERING_WORKFLOW_AND_PRODUCTIVITY.md). Apply it as an operational supplement. It does not override the master plan, reduce required tests, authorize unapproved tools/providers, or bypass Gate C, D or E.


## 14. Owner-directed execution cadence and test timing

The owner has explicitly selected a continuous implementation cadence to reduce delay and repeated setup cost. Apply this execution sequence while preserving the full DIPEP scope, standards, requirements and acceptance criteria:

1. Planning is treated as completed for the current program baseline.
2. Existing design artifacts are the approved starting baseline. Do not restart broad planning or redesign work; close only concrete design gaps that block safe implementation.
3. Implement the program in coherent, bounded work packages and continue across related tasks without pausing for a test campaign after every small edit.
4. **Do not run automated or manual tests during incremental implementation.** Defer the relevant test set until the corresponding complete part/workstream is implemented.
5. At the end of each complete part, run its accumulated verification set. After the parts are complete, run integration/regression and final program acceptance.
6. Until those checks are actually run, record work as IMPLEMENTED or IN_PROGRESS, never VERIFIED. Source review and status reporting must not be represented as a passing test.
7. This cadence changes when tests are run, not what must eventually be tested. No required DIPEP test, security review, accessibility check, performance measurement, or acceptance criterion is removed.

This owner-directed cadence takes precedence over any generic suggestion to run a full test set after each small change. It does not authorize merge, production deployment, or bypass of integration and production approval gates.
