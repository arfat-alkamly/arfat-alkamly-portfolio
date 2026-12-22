# DIPEP Administration — Vercel Deployment Runbook

**Hosting:** Vercel project `dipep-admin`  
**Source repository:** `arfat-alkamly/arfat-alkamly-portfolio`  
**Source branch:** `feat/admin-platform-foundation`  
**Application root:** `apps/admin`  
**Framework:** Vite + React SPA with Vercel Node.js API Function  
**Database:** Neon PostgreSQL `development` branch only

## Verified Vercel state

- The Vercel project `dipep-admin` is linked to this repository and uses the Vite framework.
- The project root is `apps/admin`; build output is `dist`; Node.js is pinned to 22.x.
- Preview deployments are protected by Vercel SSO.
- The last pre-migration deployment failed because its build command referenced a missing `vite.vercel.config.ts`. The log confirmed `[UNRESOLVED_ENTRY]`; this runbook and source configuration replace that missing config with the standard Vite config.
- `DATABASE_URL`, `NEON_AUTH_BASE_URL`, `NEON_AUTH_JWKS_URL`, and existing admin support variables are scoped to Preview and Development, not Production.
- `DATABASE_URL` is intended for the least-privilege `dipep_admin_runtime` role on Neon development. Never use the database owner connection for runtime.
- The active owner allowlist row and matching Neon Auth user exist. The owner email was previously reported as unverified; complete the email OTP flow before expecting a successful first sign-in. Never manually set the verification flag.
- The same-origin `/api/auth/*` proxy applies a persistent five-failure / 15-minute lockout using `public.admin_login_attempts`.
- The thirteen application tables in `public` and nine Neon Auth tables in `neon_auth` were previously verified. Content tables were empty at the last documented check; no content import is authorized by this runbook.
- Application build, function runtime, login and end-to-end acceptance remain pending until the new Preview deployment passes.

## Vercel routing

- Static assets are built by `vite build` into `dist/`.
- `api/[...path].ts` adapts Node.js requests into Web `Request` objects and invokes the existing API handler.
- The Vercel rewrite sends client-side SPA routes to `index.html`; API requests are handled by the filesystem function first.
- Keep authentication, database and JWT verification server-side. Do not put credentials in Vite client variables.

## Required Preview environment

Set these Vercel variables for Preview and Development only:

- `DATABASE_URL` — least-privilege Neon development connection.
- `NEON_AUTH_BASE_URL` — Neon Auth development base URL.
- `NEON_AUTH_JWKS_URL` — Neon Auth development JWKS URL.

Do not configure development database credentials for Production. Keep Preview SSO enabled. Never expose secret values in logs or commits.

## Acceptance sequence

1. Confirm GitHub Actions typecheck and Vite build succeed.
2. Confirm Vercel Preview build is READY and protected by team SSO.
3. Open `/api/health`; expect a successful response only when required runtime environment is configured.
4. Verify the browser uses same-origin `/api/auth` and cookies survive sign-in/session refresh.
5. Complete owner email OTP verification, then verify owner allowlist authorization.
6. Verify failed sign-ins trigger the five-attempt lockout and successful sign-in clears the counter.
7. Verify dashboard, content list, revisions, publishing, archive and audit APIs against Neon development only.
8. Run Playwright against Preview after obtaining access through Vercel SSO.
9. Do not connect the public website or import content until a separately reviewed acceptance record exists.

## Content import controls

- Generate and review the canonical manifest before importing.
- Confirm Arabic/English completeness, ownership classifications, source hashes, asset existence and disclosure fields.
- Keep AEGIS-TITAN limited to its approved public summary; never import internal architecture or sensitive operational details.
- The importer requires both `--apply` and `DIPEP_IMPORT_APPROVED=YES`, and must target Neon development only.
- Reconcile record counts, revisions and audit events before considering an import complete.

## Explicit exclusions

- No deployment to the public site's `portfolio` branch.
- No Production database credentials or Production environment configuration.
- No production promotion or custom-domain cutover without separate explicit approval.
- No Cloudflare Worker, R2 bucket or Cloudflare deployment workflow remains in the admin hosting path.
- Media upload stays unavailable until private object storage and its authorization model are implemented and verified.
