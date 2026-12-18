# DIPEP — Program Workspace

**Program:** ARFAT ALKAMALI — DIGITAL IDENTITY PLATFORM ENGINEERING PROGRAM  
**Repository:** `arfat-alkamly/arfat-alkamly-portfolio`  
**Production branch:** `portfolio`  
**Documentation/work branch:** `ee/security-ci-foundation`  
**Status:** Phase 0 ACCEPTED and CLOSED through Gate B; Phase 1 IN_PROGRESS for planning/design only.  
**Documentation baseline:** expanded specification set; no application implementation authorized.

This directory is the durable engineering source of truth. Read the governing documents before planning or changing project code. The repository registers, not chat narration, determine actual task state and evidence.

## Document map

| Document | Authority / purpose |
|---|---|
| [MASTER_PLAN.md](./MASTER_PLAN.md) | Governing vision, scope, principles, standards, quality weights, phases and gates |
| [PHASE_EXECUTION_SPECIFICATIONS.md](./PHASE_EXECUTION_SPECIFICATIONS.md) | Phase-by-phase objectives, work packages, dependencies, deliverables and exit criteria (Phases 0–12) |
| [SYSTEM_DESIGN_CONTRACTS.md](./SYSTEM_DESIGN_CONTRACTS.md) | System layers, candidate bounded contexts, data/API/media/localization contracts and required diagrams |
| [ARCHITECTURE_BLUEPRINT.md](./ARCHITECTURE_BLUEPRINT.md) | Target architecture, modular boundaries, data, security, deployment and parallel-branch model |
| [SECURITY_PRIVACY_THREAT_MODEL.md](./SECURITY_PRIVACY_THREAT_MODEL.md) | Assets, trust boundaries, threat scenarios, data classification and security design requirements |
| [QUALITY_VERIFICATION_FRAMEWORK.md](./QUALITY_VERIFICATION_FRAMEWORK.md) | Quality scorecard, test levels, acceptance matrices, accessibility/security/performance evidence |
| [EXECUTION_METHODOLOGY.md](./EXECUTION_METHODOLOGY.md) | Owner-created mandatory method: Planning → Design → three-stage Implementation → stage-gated Testing |
| [ENGINEERING_WORKFLOW_AND_PRODUCTIVITY.md](./ENGINEERING_WORKFLOW_AND_PRODUCTIVITY.md) | Task lifecycle, tool selection, batching, parallel execution, test selection and productivity controls |
| [PRODUCT_VISION_AUDIENCES_AND_SCOPE.md](./PRODUCT_VISION_AUDIENCES_AND_SCOPE.md) | Phase 1 product vision, audiences, intended outcomes, product surfaces and scope boundaries |
| [PUBLIC_VISITOR_AND_OWNER_JOURNEYS.md](./PUBLIC_VISITOR_AND_OWNER_JOURNEYS.md) | Public visitor journeys, future owner/CMS workflows, policy boundaries and cross-surface acceptance criteria |
| [EXECUTION_REGISTERS.md](./EXECUTION_REGISTERS.md) | Roadmap, tasks, decisions, integrations, risks and quality evidence |
| [CHANGE_CONTROL_AND_HANDOFF.md](./CHANGE_CONTROL_AND_HANDOFF.md) | Permission gates, branch/PR rules, release control and session continuity |

## Authority and precedence

1. `MASTER_PLAN.md` is authoritative for approved vision, scope, requirements, standards, quality weights, phases and program acceptance.
2. `PHASE_EXECUTION_SPECIFICATIONS.md` elaborates phase execution; it may not silently change master-plan requirements or gates.
3. `EXECUTION_METHODOLOGY.md` governs work organization and cadence; it does not reduce quality or scope.
4. Approved ADRs and `SYSTEM_DESIGN_CONTRACTS.md` govern accepted technical decisions and design contracts. A candidate design is not an approved implementation decision.
5. `SECURITY_PRIVACY_THREAT_MODEL.md` and `QUALITY_VERIFICATION_FRAMEWORK.md` define verification expectations; neither constitutes proof that controls have been implemented or standards certified.
6. `ARCHITECTURE_BLUEPRINT.md` describes the target architecture, subject to approved ADRs and repository constraints.
7. `EXECUTION_REGISTERS.md` is the operational source of truth for task status, evidence, risks and integration facts.
8. `CHANGE_CONTROL_AND_HANDOFF.md` governs permissions, integration, deployment and continuity.

If documents conflict, stop the affected work, preserve the stricter safety/approval boundary, record the conflict and resolve it through a documented change/decision. Never infer implementation permission from a design document.

## Mandatory operating sequence

**Planning → Design → Implementation → Experimentation & Testing.**

Implementation has three stages:
1. Engineering structure, environment and approved foundations.
2. Complete coding for the authorized scope.
3. Implementation closeout, integration completeness review and test readiness.

Verification is stage-gated and risk-based: task guardrails, module tests, phase acceptance, cross-phase integration/regression, and final program acceptance. Findings are consolidated, remediated in coherent batches and re-tested. Do not run a full acceptance campaign after every small edit; do not defer necessary safety checks.

## Current program status and permission boundary

- Phase 0 was accepted by the owner through Gate B on 2026-12-19 and is CLOSED for its documented baseline scope. Its limitations and discovered issues remain tracked for later phases; this does not reopen Phase 0.
- Phase 1 is active for planning/design only. Gate B did not authorize application implementation, database/storage provisioning, authentication/CMS implementation, production settings changes, PR merges or deployment.
- Phase 1 must complete its specifications and owner review before Gate C can authorize a defined implementation scope.
- Gate D is separately required for integration/merge. Gate E is separately required for production deployment.
- The Projects and Certificates improvement authority remains bounded by the owner-approved improve-without-diminishing rule and applicable phase/gates.
- AEGIS-TITAN's public privacy boundary remains mandatory.

## Baseline and branch controls

- Audited production baseline snapshot: `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`.
- Current documentation/work lane: `ee/security-ci-foundation`.
- Production branch: `portfolio`; do not modify or merge into it without the required approval.
- Preserve already merged work PR #41, #42 and #38. Reinspect open/legacy PRs before any reuse or integration.
- Recheck branch heads, PR states, files and deployment state at the time of action; dated audit facts are not timeless.
- The duplicate Vercel project's preview-disable instruction remains in force; do not re-enable or alter Vercel settings without explicit approval.

## Required reading before every session

Read, in this order:
1. `README.md`
2. `MASTER_PLAN.md`
3. `PHASE_EXECUTION_SPECIFICATIONS.md`
4. `EXECUTION_METHODOLOGY.md`
5. `SYSTEM_DESIGN_CONTRACTS.md` and `ARCHITECTURE_BLUEPRINT.md`
6. `SECURITY_PRIVACY_THREAT_MODEL.md`
7. `QUALITY_VERIFICATION_FRAMEWORK.md`
8. `EXECUTION_REGISTERS.md`
9. `CHANGE_CONTROL_AND_HANDOFF.md`

Then inspect the current repository branch/HEAD, task evidence, affected files and open PRs before acting. Do not repeat completed work or infer success from prior chat claims.
