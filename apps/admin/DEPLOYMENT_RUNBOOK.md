# DIPEP Administration — Deployment Runbook

**Target:** `arfat-admin.arfat-alkamly.workers.dev`  
**Source branch:** `feat/admin-platform-foundation`  
**Application root:** `apps/admin`  
**Database target:** Neon `development` branch only.

## Current state

The independent administration application and Worker API exist in source. Neon development schema and Managed Better Auth are provisioned. The Cloudflare workers.dev namespace is reserved, but the Worker is not deployed and the hostname is not live.

## Account-level prerequisites

1. **Enable R2 if media uploads are required.** The R2 API currently returns `Please enable R2 through the Cloudflare Dashboard`. No bucket or paid subscription has been created. After activation, create a dedicated private bucket for admin uploads and configure a Worker binding; do not make sensitive objects public by default.
3. **Provide the owner's sign-in email.** Public sign-up is intentionally disabled. Create the single owner identity in Neon Auth, complete email verification/password setup, then insert the matching `auth_user_id` and verified email into `admin_accounts` using the privileged provisioning connection. The Worker runtime role cannot write this allowlist.
4. **Install the runtime database secret.** Obtain a connection string for role `dipep_admin_runtime` on Neon `development`, then store it only as GitHub encrypted secret `DIPEP_NEON_DATABASE_URL` for the tag-gated deployment workflow. The workflow installs it as Cloudflare Worker secret `DATABASE_URL`; never put it in Git, a Vite variable, a browser bundle or documentation.
5. **Set the public build-time Auth URL.** The Vite build needs `VITE_NEON_AUTH_URL` set to the Neon Auth development URL from `.env.example`. It is a public endpoint, not a secret.

## Automated staging deployment

A tag-gated GitHub Actions workflow is available at `.github/workflows/admin-deploy.yml`. It deploys only the isolated `apps/admin` application to the reserved workers.dev staging hostname and never touches the public Vercel site.

Required repository configuration:
- Secret `CLOUDFLARE_API_TOKEN` with Workers Scripts:Edit and Account Settings:Read permissions.
- Secret `DIPEP_NEON_DATABASE_URL` containing the connection string for `dipep_admin_runtime` on Neon `development` (never use the owner role).
- Variable `CLOUDFLARE_ACCOUNT_ID` set to the Cloudflare account ID.
- Variable `VITE_NEON_AUTH_URL` set to the Neon Auth development base URL.

The workflow does not run on branch pushes or pull requests. It runs only when an explicit `admin-staging-*` tag is pushed to the selected feature-branch commit. Create the `admin-staging` GitHub Environment with a required reviewer before creating the tag; the reviewer gate is the final manual approval. It writes the database connection string to a temporary ignored file and passes it to `cf deploy --secrets-file`; the file is removed when the job exits and the secret is stored as a Cloudflare Worker secret, not bundled into the browser assets.

## Build configuration

- Git branch: `feat/admin-platform-foundation`
- Root directory: `apps/admin`
- Install: `npm install`
- Build: `npm run build`
- Deploy: `npm run deploy`
- Node.js: `22.19+`

The native Cloudflare Git integration is not connected; this is not a blocker because the GitHub Actions tag-gated workflow deploys directly with a scoped Cloudflare API token. Do not deploy an empty placeholder Worker merely to make the URL resolve.

## Data import

A no-write preview workflow is available at `.github/workflows/admin-content-preview.yml`. It runs only when an explicit `admin-import-preview-*` tag is pushed, generates the canonical manifest, invokes the importer's dry-run mode, and uploads the manifest as a 14-day GitHub Actions artifact. It does not need database credentials and cannot write to Neon.

1. Generate `.generated/content-import-manifest.json` with `npm run content:manifest` (locally or through the preview workflow).
2. Review the source hash, record counts, locale completeness, media references, ownership classifications and AEGIS-TITAN disclosure fields.
3. Keep the importer disabled until the owner has reviewed the generated report.
4. To apply the import, the explicit importer requires both `--apply` and `DIPEP_IMPORT_APPROVED=YES`; use Neon `development` only.
5. Never import to the default/main branch or connect the public website before the separate integration approval.

## Release controls

- The public Next.js/Vercel production site and `portfolio` branch are outside this deployment.
- No PR merge, public-site API integration or production deployment is authorized by this runbook.
- Automated tests, typechecks, build verification and acceptance checks remain deferred until the implementation boundary specified by the owner.
