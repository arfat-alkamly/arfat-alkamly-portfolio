# DIPEP Phase 0 — Initial Branch Reconciliation

Date: 2026-12-23
Base: `portfolio` at `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`
Preparation branch: `dipep/phase-0-audit-prep-2026-12`
Status: Initial source comparison only; no merge, deployment, or runtime validation performed.

## 1. Branch ancestry and divergence

| Branch | Head SHA | Ahead of portfolio | Behind portfolio | Initial interpretation |
|---|---|---:|---:|---|
| `feat/admin-platform-foundation` | `5a4b6eb2ac3ea842cb06c4b03f133677375153df` | 163 | 0 | Admin foundation workstream; not present in `portfolio` tree. |
| `feat/admin-vercel-runtime` | `796a64e1e68f609a23b332f263fef2c3064c763a` | 324 | 0 | Later admin runtime workstream; Vercel + Neon development documented. |
| `ee/security-ci-foundation` | `53ba95f8d04a3bbb26ff94b46a2fb37cf514acf7` | 55 | 0 | DIPEP engineering architecture, execution, security and traceability documentation. |
| `seo-indexability-hardening-2026-12` | `cb3849ea6e38c852e57a49f906a9cb7cbeba29c1` | Not compared in this pass | Not compared | Existing SEO branch requires review before reuse. |

All three compared branches share the current `portfolio` commit as their merge base and report zero commits behind. This is ancestry information, not a statement that they are safe to merge.

## 2. Admin implementation evidence found in source

The `feat/admin-vercel-runtime` tree contains:
- Independent `apps/admin` React/Vite SPA.
- Vercel API adapter at `apps/admin/api/router.ts` and `apps/admin/vercel.json`.
- Drizzle schema at `apps/admin/src/db/schema.ts`.
- SQL migrations `0001_initial.sql` through `0008_...sql`.
- Neon Auth client/proxy and owner authorization code.
- Unit/worker tests and Playwright E2E configuration.
- Admin API contracts, deployment runbook, content taxonomy, inventory, and DIPEP execution documents.

The admin README and deployment runbook specify Vercel only, Neon development branch `br-orange-cake-bhkl0lsz`, and the separate Vercel project `dipep-admin`. This is repository documentation/source evidence, not independent confirmation of current Vercel deployment health or live database state.

## 3. Documentation drift requiring resolution

- `docs/DIPEP/ADMIN_PLATFORM_DESIGN.md` still describes Cloudflare Workers and Cloudflare R2 as runtime/storage choices.
- The newer `apps/admin/README.md` and `apps/admin/DEPLOYMENT_RUNBOOK.md` describe Vercel as the only admin runtime and explicitly state Cloudflare is not a deployment target.
- `docs/DIPEP/decisions/ADR-0004-cloudflare-workers-admin-hosting.md` remains approved in the historical record, but conflicts with the later Vercel runtime direction. It needs a superseding ADR or explicit status change; do not silently rewrite history.
- Media provider/storage remains unresolved in the source evidence: the older design references Cloudflare R2, while the Vercel runbook says media upload is not implemented and must not be represented as available.

## 4. Data provenance discrepancy — critical

- `apps/admin/README.md` says the development database contains existing content records and revisions and warns not to rerun the importer.
- `apps/admin/DEPLOYMENT_RUNBOOK.md` states 60 content records, 120 translations and 60 revisions exist in Neon development, with provenance still to be reconciled.
- `docs/DIPEP/IMPLEMENTATION_PROGRESS_2026-12-19.md` says no content rows had been imported and lists import as NOT STARTED.
- The same progress document describes 103 candidate source records, while the runbook describes the currently populated database with 60 content records.

These are conflicting historical statements. Before any import, overwrite, migration, publish, or destructive data operation, inspect the live development database read-only, identify the exact migration/import history, reconcile source hashes and row counts, and verify a restorable backup. No data mutation is authorized by this report.

## 5. Verification status

- GitHub source tree and branch comparisons: inspected.
- Admin application source and schema: present on `feat/admin-vercel-runtime`.
- Neon development configuration: described in the runbook; not independently queried during this pass.
- Vercel admin deployment: not verified.
- Owner sign-in against live Neon Auth: not verified.
- CRUD against live Neon: not verified.
- Unit tests, E2E, typecheck, build and security workflows: not executed in this pass.
- Latest push workflow lookup for admin branch head returned no runs in the queried event filter; this is not proof that no other workflow events exist.

## 6. Required next audit actions

1. Compare the full `feat/admin-platform-foundation` → `feat/admin-vercel-runtime` delta to identify runtime migration changes and any regressions.
2. Read the latest `ADMIN_COMPLETE_IMPLEMENTATION_PLAN.md`, `MASTER_PLAN.md`, `EXECUTION_REGISTERS.md`, `REQUIREMENTS_TRACEABILITY_AND_VERIFICATION_MATRIX.md`, and security threat model.
3. Inspect all 8 SQL migrations, Drizzle schema, API router, worker handlers, auth proxy, and public content projection.
4. Verify Vercel project configuration and deployment commit using authorized Vercel access.
5. Perform read-only Neon inspection and data provenance reconciliation before any mutation.
6. Inspect workflow definitions and workflow runs for the exact branch/commit and distinguish CI pass from live-service acceptance.
7. Reconcile the Vercel hosting decision and storage decision through explicit ADRs.
8. Only after the above, publish a traceable Phase 1 execution plan.

## 7. Safety boundary

No files on `portfolio` were changed. No merge, deployment, Neon mutation, credential change, or production configuration change was performed. This report and the decision record exist only on the Phase 0 preparation branch.