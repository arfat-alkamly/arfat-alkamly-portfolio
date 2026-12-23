# DIPEP — Admin Runtime Deep Review

**Date:** 2026-12-23  
**Review branch:** `dipep/phase-0-audit-prep-2026-12`  
**Admin source branch:** `feat/admin-vercel-runtime`  
**Admin source HEAD:** `ce48621b22266c7a1fbbc7979813cfe117ce4211`  
**Scope:** Read-only review of SQL migrations, Drizzle schema, owner-auth flows, Vercel deployment metadata, GitHub Actions evidence, and deployment-protection response.

## 1. Executive result

The separate `dipep-admin` Vercel project has a READY Preview for `feat/admin-vercel-runtime` at commit `ce48621`. This confirms deployment/build readiness for that admin project only. It does not establish successful owner sign-in, live database CRUD, or production readiness.

The preview URL and `/api/health` are protected by Vercel Deployment Protection. A read-only fetch returned `login_required` for both. No attempt was made to bypass protection or authenticate as the owner.

The public Next.js Vercel project has a recorded ERROR deployment for an earlier commit `04e9dbe`. Its build log identifies a TypeScript resolution failure for `@neon/auth` imported from `apps/admin/src/auth/client.ts`. Separately, the current admin HEAD has a failed GitHub cross-project compatibility run because `actions/setup-node` cannot resolve the configured root `package-lock.json` cache path. These are separate failures and must not be conflated.

**Disposition:** Phase 0 remains open. Keep all source branches, deployment settings, and Neon data unchanged until remediation scope and approvals are recorded.

## 2. Current Vercel and CI evidence

### Admin project

- Vercel project: `dipep-admin` (`prj_HiOSbbhtoScZcNhbE0X0f1hx5bqy`).
- Branch: `feat/admin-vercel-runtime`.
- Deployment: `dpl_EjDewr9GwCTCViSA9UuTnkWtFoap`.
- State: `READY`, target `preview`.
- Commit: `ce48621b22266c7a1fbbc7979813cfe117ce4211`.
- Preview URL: `https://dipep-admin-g1h2x0a20-arfat-alkamly.vercel.app`.
- Deployment Protection prevented unauthenticated inspection of both the app and `/api/health`; both returned `login_required`.

### Public Next.js project

- Vercel project: `arfat` (`prj_sSHfnVWqj2d71JgAjNJt424DJ3fw`).
- The inspected failed deployment was for commit `04e9dbeeb1aee82c45f0acd2b12473b62f518cfc`, not the current admin HEAD.
- Build log: Next.js compilation succeeded, then TypeScript validation failed at `apps/admin/src/auth/client.ts:1` with `Cannot find module '@neon/auth' or its corresponding type declarations.`
- This is evidence of a failure on that specific deployment commit. Re-run a public-site preview at the current HEAD after the repository-level compatibility gate is repaired; do not claim the same failure has been re-tested on `ce48621`.

### GitHub Actions

- Current admin HEAD: `ce48621b22266c7a1fbbc7979813cfe117ce4211`.
- Push workflow run `51200474047`, “DIPEP Admin Cross-Project Compatibility”: **failure**.
- Job `public-site-compatibility` failed during `actions/setup-node@v4`; dependency installation, public typecheck and build were skipped.
- Job log confirms `cache-dependency-path: package-lock.json` and reports: `Some specified paths were not resolved, unable to cache dependencies.`
- The audited root `portfolio` tree has no root npm/pnpm/yarn lockfile. The workflow therefore points at a missing root cache dependency file.
- No pull_request workflow run was returned for this exact commit.

## 3. Database migration and Drizzle review

Eight SQL migrations exist under `apps/admin/migrations`.

### Confirmed structural drift

- Migration `0001_initial.sql` defines substantial PostgreSQL CHECK constraints for content type, ownership basis, visibility, status, JSON object shape, positive versions, translation locale/status, media provider/status/visibility, and other invariants.
- `schema.ts` does not represent all of those CHECK constraints. This weakens schema fidelity and makes future ORM-generated migrations unsafe until reconciled.
- Migration `0003_content_type_scoped_slugs.sql` changes the original global slug uniqueness to a composite `(content_type, slug)` constraint. Drizzle reflects the composite uniqueness, but the full constraint/index inventory still needs canonical comparison.
- The committed DB compatibility report records name differences for unique constraints/indexes on translations, media assets, taxonomy terms, and revisions.
- `admin_login_attempts` and `owner_setup_tokens` are used by raw SQL but are not represented in the current Drizzle schema.
- Index sort-direction and exact predicate fidelity also require comparison before schema generation is enabled.

### Least-privilege migration

- `0008_runtime_least_privilege_pending_approval.sql` is explicitly marked **PENDING APPROVAL — DO NOT APPLY AUTOMATICALLY**.
- It proposes revoking broad runtime table privileges and granting only the operations currently needed by the worker.
- The committed compatibility audit reports broad direct CRUD grants on public application tables. This review did not independently query live Neon grants.
- Do not apply migration 0008 until a restorable backup, role/grant inventory, rollback procedure, and owner approval are documented. It is not enough to commit the migration file.

## 4. Owner authentication and setup findings

### Finding AUTH-01 — Owner credential function can partially update email

**Severity:** High  
**Evidence:** `0007_owner_self_service_credentials.sql`, function `public.set_owner_credentials`.

The function updates `neon_auth."user".email` before it checks whether the owner's credential account row exists and whether the password update succeeded. If the credential update finds no row, the function returns `CREDENTIAL_ACCOUNT_NOT_FOUND`. A PL/pgSQL `RETURN` does not roll back earlier successful statements in the function; absent an explicit exception/rollback, the email update can remain committed while the password remains unchanged.

**Required correction:** Reorder validation so the owner and credential row are locked and verified before any mutation; perform all changes atomically and raise an exception (or use an explicit transaction-safe outcome design) on any partial failure. Add a database-level test proving email, password hash, admin account email and setup-token consumption either all commit or none commit.

### Finding AUTH-02 — Password reset uses a hard-coded owner email

**Severity:** Medium  
**Evidence:** `apps/admin/src/App.tsx`.

The setup UI permits choosing the owner email, but `OWNER_EMAIL` is hard-coded as `alkamlyrfat@gmail.com` and `requestPasswordReset()` compares against and sends to that constant. If the owner initializes or changes the account to another valid email, the password-reset UI will reject the actual owner email.

**Required correction:** Derive the reset target from the authoritative active owner record/server response, avoid client-side email allowlisting, and retain the provider's non-enumerating response behavior. Test setup with an alternate owner email and the subsequent reset flow.

### Positive controls observed in source

- Owner API authorization verifies JWT signature using the configured JWKS and checks issuer/audience, subject, email and active owner mapping.
- Public sign-up is documented as disabled in the development Neon Auth configuration.
- Same-origin checks are present on auth proxy and state-changing content endpoints.
- The worker uses no-store responses for authenticated/admin JSON.
- Login lockout logic exists in the auth proxy.

These are source-level observations only; no successful live sign-in/session/authorization test was performed.

### Remaining auth assurance gaps

- The runbook says MFA is not configured and email verification is not required in the inspected development provider configuration.
- No live owner sign-in or session restoration was verified because the preview is protected and no authenticated browser session was used.
- Review rate-limit identity inputs and provider reset behavior in an authorized test environment before production acceptance.

## 5. Configuration and documentation drift

### Finding CFG-01 — Environment example still describes Cloudflare

**Severity:** Medium  
**Evidence:** `apps/admin/.env.example`.

The file still says `DATABASE_URL must be configured as a Cloudflare Worker secret`, while the current runbook and deployment architecture specify Vercel Node.js Functions. The example also lists `VITE_NEON_AUTH_URL`, whereas the Vercel runtime contract uses server-side `NEON_AUTH_BASE_URL`.

**Required correction:** Replace the stale example with a safe Vercel-specific environment template, clearly separating public Vite variables from server-only secrets. Never place `DATABASE_URL`, cookie secrets, or other credentials in `VITE_*` variables.

### Finding CFG-02 — Cross-project workflow cache path is invalid

**Severity:** High for CI reliability  
**Evidence:** run `51200474047`, job `158141980510`.

The workflow asks setup-node to cache against root `package-lock.json`, but the root public-site branch has no root lockfile. The job fails before install/typecheck/build. Correct the workflow to use an existing dependency lockfile path or intentionally disable npm caching for the root project until a lockfile exists. Do not fabricate a lockfile without selecting and validating the root package manager.

## 6. Branch topology and integration boundary

The latest compare still shows `feat/admin-platform-foundation` and `feat/admin-vercel-runtime` as diverged: 172 commits ahead and 11 commits behind relative to the merge base. Do not merge either branch wholesale. The Vercel branch removes the old Cloudflare config and adds the Vercel adapter/runbook, but historical Cloudflare wording remains in `.env.example` and must be corrected.

The production `portfolio` branch, Neon database, Vercel environment settings, Auth provider settings and DNS were not modified in this review.

## 7. Ordered remediation plan

1. Repair and test the owner-credential SQL function's atomicity (AUTH-01).
2. Remove the hard-coded owner email from password-reset flow and test alternate owner email (AUTH-02).
3. Correct the Vercel environment example and server/client variable boundary (CFG-01).
4. Fix the root cross-project CI cache path, then rerun the current commit's workflow (CFG-02).
5. Reconcile every Drizzle table, index, constraint, predicate and raw-SQL table against the canonical migrations and live compatibility inventory.
6. Prepare—but do not apply—the least-privilege grant change only after backup/restore and rollback approval.
7. Obtain an authorized owner browser session to verify sign-in, session restoration, health, owner-only authorization and real CRUD against the development database.
8. Verify public-site preview on a current commit and ensure admin-only packages do not break the root Next.js build.
9. Reconcile phase/task registers so IMPLEMENTED, VERIFIED, INTEGRATED, DEPLOYED and ACCEPTED remain distinct.

## 8. Verification boundary

This review used read-only GitHub source/history, Vercel deployment metadata/logs, and an unauthenticated fetch of the protected preview. It did not:
- sign in or bypass deployment protection;
- query or mutate Neon in this review;
- apply migrations or change grants;
- alter Vercel environment variables, project settings, or deployments;
- merge branches or pull requests;
- modify the production `portfolio` branch.

**Phase 0 is not closed by this report.** The findings must be triaged, source-level fixes tested on isolated branches, and runtime/data checks completed with explicit authorization.


## 9. Public-site-to-admin scope traceability

**Finding SCOPE-01 — Content model breadth needs explicit public-site traceability before acceptance.**

The admin domain currently declares 14 content types: profile, education, experience, project, product, credential, skill, research, lab, contribution, publication, organization, award and achievement. The admin workspace configuration marks Profile, Engineering, Research, All Content, Review & Publishing and Activity as available; System Operations is planned/disabled. These views currently reuse a generic content manager for several groups rather than proving a complete, dedicated workflow for every type.

The committed public-site integration audit lists the currently implemented public source families as projects, project details, skills, labs, credentials, research, About/profile and organizations. It also records that the database currently has no profile, education, experience or organization rows, and that the public site does not yet read from Neon. Product, contribution, publication, award and achievement do not appear as separate current public data families in that inventory.

This is not proof that these content types are invalid: some may be explicitly required by the approved DIPEP product specification or may be future public capabilities. However, the current admin implementation does not yet show a complete traceability chain from each type/workspace to an approved public-site requirement, page/section, field contract, bilingual presentation and acceptance test.

**Required correction before declaring the admin scope complete:**
1. Build a traceability matrix: approved site requirement → public route/section → content type → admin workflow → API/schema contract → Arabic/English acceptance test.
2. Keep types with no approved current or planned public-site requirement marked PLANNED or DEFERRED, not AVAILABLE, until their public-site requirement is implemented and accepted.
3. Do not add new admin navigation or specialized CRUD screens merely because a type exists in the schema.
4. Complete the public website requirements first, then derive final admin navigation and management workflows from the accepted public-site inventory, as directed by the owner.
5. Keep shared generic infrastructure only where it is demonstrably required by the approved content model; do not interpret a generic manager screen as completion of all type-specific editing workflows.

**Governance reconciliation:** ADMIN_COMPLETE_IMPLEMENTATION_PLAN.md version 2.1 states that administration-branch implementation was authorized on 2026-12-23. The later owner direction in the project conversation explicitly prioritizes completing the public website requirements before designing admin functions that do not yet exist on the site. Treat this as a scope/approval reconciliation item. The master DIPEP plan remains authoritative; this review does not authorize additional admin feature work or a change to the public branch.


## 10. Reconciliation of the 11 commits unique to feat/admin-platform-foundation

Compared the two branch tips directly. Relative to the merge base `7fe34b54a1af43c00425c516b3f5917409b655c2`, `feat/admin-platform-foundation` has 11 unique commits and `feat/admin-vercel-runtime` has 172 unique commits. The 11 commits were enumerated and their changed-file patches inspected individually. No cherry-pick or merge was performed.

| Unique commit | Change | Current Vercel branch comparison | Disposition |
|---|---|---|---|
| `1620557` | Move admin runtime from Cloudflare Worker to Vercel | Current branch has a Vercel Node.js adapter, Vercel config and runbook; Cloudflare deploy config/dependencies removed | Superseded by current implementation; do not cherry-pick |
| `80f892c` | Add stable Vercel API function entrypoint | Current branch uses `apps/admin/api/router.ts` with Vercel request/response adapter | Superseded by newer adapter; do not cherry-pick |
| `5e79727` | Preserve API routes before SPA fallback | Current `vercel.json` routes `/api/:path*` to the function before the SPA fallback | Functionality retained in newer routing contract |
| `5a4b6eb` | Replace unhandled catch-all API function | Current branch has a fixed router entrypoint and explicit catch/error response | Superseded by newer adapter; do not cherry-pick |
| `523653f`, `1fd861e` | Synchronize document `lang` and `dir` with locale | Current `App.tsx` has the locale `useEffect` updating document language and direction | Functionality already present |
| `8a7717a`, `7a9e442`, `94cc4ed`, `84f66c` | Add Playwright tooling/config, CI execution and bilingual sign-in smoke test | Current branch has a Playwright config, `e2e/login.spec.ts`, and a dedicated `admin-e2e.yml` workflow; the test is deliberately unauthenticated and mocks fetch | Functionality retained and adapted; current test is still a UI smoke test, not owner-auth acceptance |
| `41dde49` | Remove invalid lockfile cache configuration from admin CI | Current Vercel branch has separate admin E2E workflow using `npm ci`, but also retains a legacy `admin-ci.yml` that targets `feat/admin-platform-foundation` and uploads a Cloudflare artifact path | Not safe to cherry-pick blindly; stale workflow requires explicit cleanup/replacement |

### Reconciliation findings

1. **No unique feature in the 11 commits currently justifies merging the old branch wholesale.** The Vercel runtime, API route preservation, locale direction synchronization and browser smoke testing have all been reimplemented or retained in the more advanced Vercel branch. Cherry-picking would risk reintroducing the earlier API adapter and obsolete configuration.
2. **Stale workflow remains:** `.github/workflows/admin-ci.yml` on `feat/admin-vercel-runtime` still triggers push only on `feat/admin-platform-foundation`, and its artifact step expects `.cloudflare/output/v1/workers/default/`. The Vercel branch has a dedicated `admin-e2e.yml` and security workflows, but the legacy workflow's pull_request trigger can still be relevant to PRs touching `apps/admin`. Determine its actual recent run/required-check status, then replace or retire it in a separately scoped CI cleanup; do not simply cherry-pick commit `41dde49` because it was a small change on the old workflow and does not resolve the current stale workflow contract.
3. **The current admin E2E suite intentionally mocks backend fetch responses as 401.** It verifies Arabic/English sign-in UI and the absence of public registration, not successful Neon Auth sign-in, token validation, owner authorization or database CRUD.
4. **The hard-coded owner email remains in current `apps/admin/src/App.tsx`** (`OWNER_EMAIL` constant). AUTH-02 remains open; none of these 11 commits resolves it.
5. **The old branch's initial Vercel API adapter was replaced by a newer fixed adapter** using `__dipep_path` and `api/router.ts`. Keep the current adapter as the candidate source of truth for further review; do not restore the old `api/index.ts` or catch-all function.

**Branch decision:** retain both branches unchanged for now. The 11 unique commits are accounted for; no cherry-pick/merge is recommended. Any cleanup of the stale workflow belongs on the Vercel branch after workflow run/required-check impact is confirmed.
