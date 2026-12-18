# DIPEP Administration — Deployment Runbook

**Target:** `arfat-admin.arfat-alkamly.workers.dev`  
**Source branch:** `feat/admin-platform-foundation`  
**Application root:** `apps/admin`  
**Database target:** Neon `development` branch only.

## Current state

The independent administration application and Worker API exist in source. Neon development schema and Managed Better Auth are provisioned. The Cloudflare workers.dev namespace is reserved, but the Worker is not deployed and the hostname is not live.

## Account-level prerequisites

1. **Connect GitHub to Cloudflare.** Cloudflare Workers Builds currently reports that the account is disconnected from its Git account. In the Cloudflare Dashboard, connect the GitHub account and grant access only to `arfat-alkamly/arfat-alkamly-portfolio`.
2. **Enable R2 if media uploads are required.** The R2 API currently returns `Please enable R2 through the Cloudflare Dashboard`. No bucket or paid subscription has been created. After activation, create a dedicated private bucket for admin uploads and configure a Worker binding; do not make sensitive objects public by default.
3. **Provide the owner's sign-in email.** Public sign-up is intentionally disabled. Create the single owner identity in Neon Auth, complete email verification/password setup, then insert the matching `auth_user_id` and verified email into `admin_accounts` using the privileged provisioning connection. The Worker runtime role cannot write this allowlist.
4. **Install the runtime database secret.** Obtain a connection string for role `dipep_admin_runtime` on Neon `development`, then add it to the Cloudflare Worker as secret `DATABASE_URL`. Never put it in Git, a Vite variable, a browser bundle or documentation.
5. **Set the public build-time Auth URL.** The Vite build needs `VITE_NEON_AUTH_URL` set to the Neon Auth development URL from `.env.example`. It is a public endpoint, not a secret.

## Automated staging deployment

A manual-only GitHub Actions workflow is available at `.github/workflows/admin-deploy.yml`. It deploys only the isolated `apps/admin` application to the reserved workers.dev staging hostname and never touches the public Vercel site.

Required repository configuration:
- Secret `CLOUDFLARE_API_TOKEN` with permission to build/deploy Workers.
- Variable `CLOUDFLARE_ACCOUNT_ID` set to the Cloudflare account ID.
- Variable `VITE_NEON_AUTH_URL` set to the Neon Auth development base URL.

The workflow is not triggered by pushes or pull requests. It must be manually dispatched after the owner approves the staging deployment. Add the `DATABASE_URL` runtime secret separately in the Cloudflare Worker settings after the script exists.

## Build configuration

- Git branch: `feat/admin-platform-foundation`
- Root directory: `apps/admin`
- Install: `npm install`
- Build: `npm run build`
- Deploy: `npm run deploy`
- Node.js: `22.19+`

The repository's Cloudflare Git integration must be connected before configuring Workers Builds. Do not deploy an empty placeholder Worker merely to make the URL resolve.

## Data import

1. Generate `.generated/content-import-manifest.json` with `npm run content:manifest`.
2. Review the source hash, record counts, locale completeness, media references, ownership classifications and AEGIS-TITAN disclosure fields.
3. Keep the importer disabled until the owner has reviewed the generated report.
4. To apply the import, the explicit importer requires both `--apply` and `DIPEP_IMPORT_APPROVED=YES`; use Neon `development` only.
5. Never import to the default/main branch or connect the public website before the separate integration approval.

## Release controls

- The public Next.js/Vercel production site and `portfolio` branch are outside this deployment.
- No PR merge, public-site API integration or production deployment is authorized by this runbook.
- Automated tests, typechecks, build verification and acceptance checks remain deferred until the implementation boundary specified by the owner.
