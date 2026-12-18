# DIPEP — Program Workspace

**Program:** ARFAT ALKAMALI — DIGITAL IDENTITY PLATFORM ENGINEERING PROGRAM  
**Repository:** `arfat-alkamly/arfat-alkamly-portfolio`  
**Production branch:** `portfolio`  
**Current documentation/work branch:** `ee/security-ci-foundation`  
**Status:** Program approved; Phase 0 baseline/reconciliation in progress.

This directory is the durable, repository-backed source of truth for the engineering program. Future sessions and contributors must read these documents before planning or changing project code.

## Document map

| Document | Purpose |
|---|---|
| [MASTER_PLAN.md](./MASTER_PLAN.md) | Governing program, scope, standards, phases, acceptance and governance |
| [ARCHITECTURE_BLUEPRINT.md](./ARCHITECTURE_BLUEPRINT.md) | Target architecture, modular boundaries, data, security, APIs and parallel-branch model |
| [EXECUTION_REGISTERS.md](./EXECUTION_REGISTERS.md) | Roadmap, task registry, decisions, integrations and quality evidence |
| [CHANGE_CONTROL_AND_HANDOFF.md](./CHANGE_CONTROL_AND_HANDOFF.md) | Approval gates, branch rules, session continuity and handoff protocol |

## Authority and precedence

1. The approved `MASTER_PLAN.md` governs scope, objectives, quality and acceptance.
2. `ARCHITECTURE_BLUEPRINT.md` defines the target design; implementation details may be refined only through recorded decisions.
3. `EXECUTION_REGISTERS.md` is the operational record of actual progress and evidence.
4. `CHANGE_CONTROL_AND_HANDOFF.md` governs permissions, integration and continuity.

A code change does not become approved merely because it appears in a plan or a branch. A task is not complete without evidence. Implemented, verified, integrated, deployed and accepted are distinct states.

## Current verified starting point

- The production branch is `portfolio`; its audited baseline commit was `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`.
- The independent branch `ee/security-ci-foundation` was created from that baseline and verified.
- The branch currently exists as the work lane for documentation and the first engineering foundation work.
- Existing merged work must be preserved: PR #41 (performance/images), PR #42 (multilingual navigation), and PR #38 (baseline security improvements).
- Open/legacy PRs #40, #39, #26 and #24 require individual reconciliation; they are not automatically approved for merging.
- No new application-code implementation, production merge or deployment is implied by this documentation commit.

The baseline above is a dated audit snapshot, not a claim that the live repository can never change. Re-check branch heads and PR states before every integration.

## Working rule

Before starting any task: read the master plan, architecture, relevant registers and latest handoff; inspect the current branch and affected files; check for already-merged work; obtain the required approval; implement in an isolated branch; test; record evidence; then request integration approval.
