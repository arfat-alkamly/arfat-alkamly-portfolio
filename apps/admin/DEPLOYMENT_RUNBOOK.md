# DIPEP Administration — Deployment Runbook

**Target:** `https://arfat-admin.arfat-alkamly.workers.dev`  
**Worker name:** `arfat-admin`  
**Source branch:** `feat/admin-platform-foundation`  
**Application root:** `apps/admin`  
**Database target:** Neon `development` branch only.

## Verified state (2026-12-19)

- The independent administration application and Worker API exist in source.
- Neon development schema and Managed Better Auth are provisioned.
- One active owner allowlist row exists in `public.admin_accounts`, and the matching Neon Auth user exists. The Auth user currently has `emailVerified=false`; complete email OTP verification before the first successful owner sign-in. Do not bypass or manually set the verification flag.
- The twelve application tables exist. Content tables are currently empty; no source content has been imported.
- Cloudflare currently returns an empty Worker Scripts list for this account. The `arfat-admin` Worker is not deployed and the workers.dev hostname is not live.
- Cloudflare's R2 API returns error 10042: R2 must be enabled through the Cloudflare Dashboard. No bucket is currently verifiable in this account. Do not create a paid subscription automatically.
- Tests, build verification, deployment and runtime acceptance checks are still pending.

## Required prerequisites

1. **R2 (only if media upload is in this release).** Enable R2 in the Cloudflare Dashboard, review any pricing/terms, then create a dedicated private bucket and configure the binding and upload API. Do not make sensitive objects public. If R2 is not enabled, keep upload functionality clearly unavailable rather than simulating success.
2. **Runtime database secret.** Obtain a connection string for role `dipep_admin_runtime` on Neon development. Store it only as the Cloudflare Worker secret `DATABASE_URL` (or as the encrypted GitHub secret `DIPEP_NEON_DATABASE_URL` used by the deployment workflow). Never use the database owner connection for runtime.
3. **Build-time Auth URL.** Set `VITE_NEON_AUTH_URL` to the Neon Auth development URL from `.env.example`. This is a public endpoint, not a secret.
4. **GitHub Actions configuration.** The tag-gated workflow requires:
   - Secret `CLOUDFLARE_API_TOKEN` with Workers Scripts:Edit and Account Settings:Read.
   - Secret `DIPEP_NEON_DATABASE_URL` containing the `dipep_admin_runtime` development connection string.
   - Variable `CLOUDFLARE_ACCOUNT_ID`.
   - Variable `VITE_NEON_AUTH_URL`.
   - GitHub Environment `admin-staging` with a required reviewer.
   The presence and values of repository secrets cannot be verified through the available GitHub read interface; do not assume they are configured.

## Staging deployment

The tag-gated workflow at `.github/workflows/admin-deploy.yml` deploys only `apps/admin` to the isolated `arfat-admin` workers.dev service. It does not touch the public Vercel site.

- Node.js: 22.19+
- Root: `apps/admin`
- Install: `npm install`
- Typecheck: `npm run typecheck`
- Build: `npm run build`
- Deploy: `npm run deploy`

The workflow does not run on branch pushes or pull requests. It runs only for an explicit `admin-staging-*` tag on the selected feature-branch commit, subject to the required GitHub Environment reviewer. Do not create the release tag until the prerequisites and code checks have passed. Do not deploy an empty placeholder Worker.

## Data import

A no-write preview workflow is available at `.github/workflows/admin-content-preview.yml`. It generates the canonical manifest and runs the importer's dry-run mode; it does not write to Neon.

1. Generate `.generated/content-import-manifest.json` with `npm run content:manifest`.
2. Review source branch/commit, source hash, counts, Arabic/English completeness, ownership classifications, asset existence, verification evidence and disclosure fields.
3. Confirm every record is attributable to the owner or explicitly classified as a contribution/reference.
4. Keep AEGIS-TITAN limited to its approved public summary; never import internal architecture or sensitive operational details.
5. Apply only after explicit owner review: `npm run content:import -- --apply` with `DIPEP_IMPORT_APPROVED=YES`, and only against Neon development.
6. Reconcile final counts and audit/revision rows before considering the import complete.

The importer refuses to overwrite unrelated owner-created records or reconcile a different prior manifest automatically.

## Release controls

- The public Next.js/Vercel production site and `portfolio` branch are outside this deployment.
- Do not merge the administration feature branch into the public-site branch.
- Do not connect public-site reads until the published-content projection, CORS, media policy and end-to-end acceptance checks are verified.
- Keep drafts, private media, audit events and operational settings private.
