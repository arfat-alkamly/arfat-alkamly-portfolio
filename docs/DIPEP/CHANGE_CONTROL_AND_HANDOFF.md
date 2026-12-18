# DIPEP — Change Control, Branch Governance & Session Handoff

## 1. Permission model

The program has distinct permission gates:

| Gate | Meaning | Current position |
|---|---|---|
| A — Strategic plan | Approve vision, scope and program | Approved |
| B — Baseline audit | Inspect and document current state | ACCEPTED by owner on 2026-12-19; Phase 0 closed for its documented scope |
| C — Implementation | Make a defined set of repository/code/config changes | Must be explicit for each coherent scope |
| D — Integration | Merge a reviewed branch/PR into target | Separate approval required |
| E — Production deployment | Deploy or change production infrastructure/settings | Separate approval required |

A request to create a branch is not permission to modify files. Permission to implement does not imply permission to merge. Permission to merge does not imply permission to deploy.

For destructive, externally visible, cost-incurring or production-impacting actions, obtain explicit approval identifying the target and intended action.

## 2. Change proposal template

Before a new implementation batch, present:
- Task IDs and objective.
- Current branch and exact base SHA.
- Files/modules expected to change.
- Files/modules explicitly protected.
- Design/API/schema/configuration impact.
- Dependencies and risks.
- Tests and acceptance criteria.
- Rollback approach.
- Whether external provider, database, Vercel or GitHub settings change.
- Required approval gate.

Do not broaden the scope silently after approval. If material scope changes, stop and request renewed approval.

## 3. Branch lifecycle

1. Inspect current repository and branch state.
2. Select the correct base and record SHA.
3. Create one isolated branch per coherent scope.
4. Record branch/task contract in the task registry.
5. Implement only approved scope.
6. Follow the mandatory DIPEP execution methodology: structure/environment, complete coding, implementation closeout, then comprehensive testing/remediation/re-test.
7. Review diff for secrets, generated files, unrelated edits and regressions.
8. Push and open PR only when authorized by the approved workflow.
9. Reconcile against latest target branch.
10. Request integration approval.
11. Merge only after explicit approval.
12. Deploy only after separate production approval.
13. Update integration and quality registers.

## 4. Multiple-branch coordination

Parallel work is allowed when tasks are independently scoped and contracts are stable.

Before parallel branches begin:
- Identify shared files and shared domain contracts.
- Assign one owner for each shared contract.
- Record dependency edges.
- Define integration order.
- Avoid two branches editing the same migration, global configuration, auth boundary or public API simultaneously.
- Prefer one foundation PR for shared infrastructure and separate consumer branches afterward.

Branch names should be descriptive, e.g.:
- `docs/dipep-architecture`
- `infra/ci-foundation`
- `feat/content-domain`
- `feat/database-foundation`
- `security/admin-auth`
- `feat/cms-projects`
- `feat/cms-credentials`
- `feat/public-content-integration`
- `test/platform-regression`

These names are examples, not branches created or approved automatically.

## 5. Pull request requirements

Every PR must include:
- Purpose and task IDs.
- Base/head branch and SHA.
- Scope and changed module list.
- Architecture/API/schema changes.
- Migration and rollback notes.
- Security/privacy impact.
- Tests run and exact outcomes.
- Screenshots or recordings for UI changes when appropriate.
- Known limitations and follow-up tasks.
- Evidence links.
- Confirmation that unrelated content/design was not changed.

Do not use PR labels, green checks or a successful preview as a substitute for full verification. Protected previews may require authentication and must be tested appropriately.

## 6. Integration policy

- Recheck current target branch before integrating.
- Review complete diff and commit history.
- Verify no duplicate work already merged.
- Check dependency and migration order.
- Run CI and required regression tests on the merge candidate.
- Inspect CSP, authentication, localization and media behavior where relevant.
- Resolve conflicts semantically.
- Preserve production history and owner-approved content.
- Obtain explicit Gate D approval before merge.
- Record merge SHA and result.

No automatic merge. No automatic production deployment.

## 7. Production deployment policy

Before Gate E:
- Confirm exact commit and target Vercel project/environment.
- Confirm secrets and environment variables.
- Confirm database migrations and backup.
- Confirm rollback procedure.
- Confirm domain, redirects, SEO and access boundaries.
- Confirm smoke tests and monitoring.
- Present expected impact and risks.
- Obtain explicit deployment approval.

After deployment, verify actual production behavior and record the deployed commit, deployment URL, checks and rollback readiness.

## 8. Session continuity protocol

At the end of each substantial session, update:
1. `MASTER_ROADMAP`
2. `TASK_REGISTRY`
3. `ENGINEERING_DECISIONS`
4. `INTEGRATION_REGISTRY`
5. `QUALITY_EVIDENCE`

Also record:
- Current repository and branch.
- Exact HEAD SHA and base SHA.
- Working-tree state, changed files and commits.
- Open PRs and current review/CI status.
- Completed work with evidence.
- Work implemented but not verified.
- Verified work not yet integrated.
- Blockers, risks and dependencies.
- User approvals already granted and approvals still required.
- The next single safe action.

### Mandatory handoff prompt contents

When a new conversation is required, prepare a complete copyable handoff prompt containing:
- Project identity and repository links.
- DIPEP document paths and instruction to read all of them first.
- Current phase and every relevant task status.
- Branches, commits, PRs and exact SHAs.
- Changed files and test evidence.
- Architecture decisions and unresolved ADRs.
- Risks, blockers and protected areas.
- Approval boundaries.
- Exact next action.
- Explicit instruction not to repeat completed work or infer success from prior chat claims.
- The mandatory execution sequence from `EXECUTION_METHODOLOGY.md`, including the three implementation stages and consolidated test/remediation/re-test cycle.

The next session must inspect the repository's current state before taking action. Chat history is supplementary; repository registers are authoritative.

## 9. Definition of done

A task is done only when:
- Scope is implemented as approved.
- Acceptance criteria are met.
- Tests are run and evidence recorded.
- Security/privacy and regression impact reviewed.
- Documentation/registers updated.
- Review outcome recorded.
- Remaining limitations are explicit.

A task may be IMPLEMENTED but not VERIFIED. Do not promote it to VERIFIED without evidence. Do not promote to INTEGRATED without a confirmed merge. Do not promote to DEPLOYED without confirming the deployed commit. Final ACCEPTED status requires owner acceptance.

## 10. Mandatory execution methodology

The owner-created method is documented in [`EXECUTION_METHODOLOGY.md`](./EXECUTION_METHODOLOGY.md) and is mandatory for every DIPEP workstream and future session.

The program-wide sequence is:
**Planning → Design → Implementation → Experimentation & Testing.**

Implementation must be delivered in three stages:
1. Prepare the engineering structure, environment and approved foundations.
2. Complete the planned coding tasks for the approved scope.
3. Close out implementation, verify integration completeness and prepare the candidate for comprehensive testing.

The testing axis is centralized:
**Comprehensive test pass → consolidated findings report → batch remediation → comprehensive re-test → evidence-based phase decision.**

Fast technical guardrails and focused diagnostics may be used during implementation when needed to keep the system safe and executable. They do not replace or fragment the planned comprehensive acceptance cycle.

This method changes work organization and delivery cadence only. It does not remove DIPEP phases, requirements, standards, quality weights, acceptance criteria, risk controls or approval gates. Do not return to repeated full acceptance testing after every small task, and do not skip necessary early safety checks or final comprehensive verification.


## 11. Phase specification and evidence governance

- `PHASE_EXECUTION_SPECIFICATIONS.md` is the phase-level elaboration of the master roadmap. Before a phase starts, create granular tasks with dependencies, impact map, deliverables, acceptance criteria and evidence requirements.
- `SYSTEM_DESIGN_CONTRACTS.md` and `SECURITY_PRIVACY_THREAT_MODEL.md` are design/verification baselines. Candidate providers and designs remain unapproved until their ADR and required owner decision are recorded.
- `QUALITY_VERIFICATION_FRAMEWORK.md` defines the evidence expected for quality claims. Never mark unmeasured criteria as passed.
- If a supporting document conflicts with `MASTER_PLAN.md`, preserve the master-plan requirement and stop the affected work until the conflict is resolved.
- Phase 0 is accepted and closed for its stated baseline scope. Carryover findings belong to their assigned later phases; they do not automatically reopen Phase 0.
- Gate B authorized Phase 1 planning/design only. Gate C is required before implementation; Gate D before integration; Gate E before production deployment.


## Owner authorization — initial implementation scope (2026-12-19)

The owner explicitly instructed that the remaining design gaps be closed against the existing baseline and implementation begin directly. This constitutes Gate C authorization for the initial independent administration foundation only: source creation under `apps/admin/`, Neon development-branch authentication/schema provisioning, and the dedicated implementation branch `feat/admin-platform-foundation`.

This authorization does not grant Gate D integration/merge approval or Gate E production deployment approval. It does not authorize changes to the public `portfolio` branch, the public Vercel deployment, or Neon production/default branch. Tests are deferred until the corresponding complete implementation part is ready, as recorded in `EXECUTION_METHODOLOGY.md` Section 14.
