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

## 4. Comprehensive test and remediation cycle

The dedicated test axis follows this sequence:

1. **Comprehensive test pass:** execute the planned test matrix across the complete in-scope integrated system, including applicable functional, integration, regression, security, performance, responsive, accessibility, SEO, data-integrity, build and operational checks.
2. **Consolidated findings report:** produce one traceable report with severity, affected module/route, reproduction evidence, root-cause hypothesis or confirmed cause, impact, owner and linked task.
3. **Batch remediation:** group related defects and resolve them in controlled batches, respecting module ownership and dependency order. Avoid fixes that silently destabilize another module.
4. **Comprehensive re-test:** rerun the complete applicable suite on the corrected integrated candidate, not merely the individual changed components. Add focused checks where needed to diagnose a failure, but do not treat a focused check as a substitute for required system-wide regression.
5. **Final verification report:** record pass/fail/blocked/deferred outcomes, residual risks, evidence links and whether the phase acceptance criteria are met.

A defect that remains after re-test returns to remediation with its traceability intact. Do not hide, downgrade or delete failed results.

## 5. Practical test boundary

This method avoids repeated full acceptance cycles after every small task; it does **not** prohibit essential early technical checks.

Permitted during implementation:
- Build/typecheck or equivalent fast feedback needed to ensure the environment and code remain executable.
- Migration syntax/consistency checks before data changes.
- Basic service connectivity and configuration validation.
- Focused diagnostics required to safely develop a component or identify a defect.
- Security checks that must run before exposing a secret, deploying a service or handling real data.

These checks are guardrails, not repeated full phase-acceptance campaigns. The comprehensive acceptance cycle remains centralized after implementation closeout.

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

Before continuing DIPEP work, read this document together with MASTER_PLAN.md, ARCHITECTURE_BLUEPRINT.md, EXECUTION_REGISTERS.md and CHANGE_CONTROL_AND_HANDOFF.md.

**Mandatory operating sequence:** Planning → Design → Implementation (Structure/Environment → Complete Coding → Implementation Closeout) → Comprehensive Testing → Consolidated Report → Batch Remediation → Comprehensive Re-test → Evidence-based phase decision.

Do not revert to a task-by-task pattern of repeatedly running the full acceptance suite after every small implementation item. Do not skip necessary technical guardrails, comprehensive verification, remediation or approval gates.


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
