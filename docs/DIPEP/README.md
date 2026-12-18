# DIPEP — Program Workspace

**Program:** ARFAT ALKAMALI — DIGITAL IDENTITY PLATFORM ENGINEERING PROGRAM  
**Repository:** `arfat-alkamly/arfat-alkamly-portfolio`  
**Production branch:** `portfolio`  
**Current documentation/work branch:** `ee/security-ci-foundation`  
**Status:** Phase 0 accepted by owner (Gate B); Phase 1 architecture and product specification in progress (planning/design only).

This directory is the durable, repository-backed source of truth for the engineering program. Future sessions and contributors must read these documents before planning or changing project code.

## Document map

| Document | Purpose |
|---|---|
| [MASTER_PLAN.md](./MASTER_PLAN.md) | Governing program, scope, standards, phases, acceptance and governance |
| [EXECUTION_METHODOLOGY.md](./EXECUTION_METHODOLOGY.md) | Owner-created mandatory operating method: Planning → Design → three-stage Implementation → comprehensive Testing |
| [ARCHITECTURE_BLUEPRINT.md](./ARCHITECTURE_BLUEPRINT.md) | Target architecture, modular boundaries, data, security, APIs and parallel-branch model |
| [EXECUTION_REGISTERS.md](./EXECUTION_REGISTERS.md) | Roadmap, task registry, decisions, integrations and quality evidence |
| [CHANGE_CONTROL_AND_HANDOFF.md](./CHANGE_CONTROL_AND_HANDOFF.md) | Approval gates, branch rules, session continuity and handoff protocol |

## Authority and precedence

1. The approved `MASTER_PLAN.md` governs scope, objectives, requirements, standards, quality and acceptance.
2. `EXECUTION_METHODOLOGY.md` governs the mandatory sequence and batching of work; it does not replace or reduce the master plan.
3. `ARCHITECTURE_BLUEPRINT.md` defines the target design; implementation details may be refined only through recorded decisions.
4. `EXECUTION_REGISTERS.md` is the operational record of actual progress and evidence.
5. `CHANGE_CONTROL_AND_HANDOFF.md` governs permissions, integration and continuity.

A code change does not become approved merely because it appears in a plan or a branch. A task is not complete without evidence. Implemented, verified, integrated, deployed and accepted are distinct states.

## Mandatory operating sequence

All DIPEP work must follow the owner-created methodology:

**Planning → Design → Implementation → Experimentation & Testing.**

Implementation has three sequential stages:
1. Engineering structure, environment and required foundations.
2. Complete coding of all tasks within the approved scope.
3. Implementation closeout, integration review and test readiness.

Testing is stage-gated and risk-based: run focused checks at task/module completion, broader checks at phase completion, integration/regression checks when major phases connect, and a comprehensive final acceptance cycle. Record findings, remediate in organized batches and re-test. Do not run a full acceptance campaign after every small edit.

This sequence applies across DIPEP Phases 0–12. The phases, deliverables, dependencies, quality criteria and approvals in `MASTER_PLAN.md` remain unchanged.

## Current program status

- Phase 0 baseline and repository reconciliation was accepted by the owner through Gate B on 2026-12-19; see Section 25 of `EXECUTION_REGISTERS.md`.
- Phase 1 is now active for planning and design only. No application implementation, integration or production deployment is authorized by Gate B. Gate C is required before implementation.
- The current work remains on `ee/security-ci-foundation`; production branch `portfolio` is protected.

## Current verified starting point

- The production branch is `portfolio`; its audited baseline commit was `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`.
- The independent branch `ee/security-ci-foundation` was created from that baseline and verified.
- The branch currently exists as the work lane for documentation and the first engineering foundation work.
- Existing merged work must be preserved: PR #41 (performance/images), PR #42 (multilingual navigation), and PR #38 (baseline security improvements).
- Open/legacy PRs #40, #39, #26 and #24 require individual reconciliation; they are not automatically approved for merging.
- No new application-code implementation, production merge or deployment is implied by this documentation commit.

The baseline above is a dated audit snapshot, not a claim that the live repository can never change. Re-check branch heads and PR states before every integration.

## Working rule

Before starting any task: read the master plan, execution methodology, architecture, relevant registers and latest handoff; inspect the current branch and affected files; check for already-merged work; obtain the required approval; implement in an isolated branch; follow the three implementation stages; complete the consolidated test/remediation/re-test cycle; record evidence; then request integration approval.
