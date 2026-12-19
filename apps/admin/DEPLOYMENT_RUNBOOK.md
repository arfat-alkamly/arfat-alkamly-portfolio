# DIPEP Administration — Vercel Deployment Runbook

**Hosting:** Vercel only  
**Vercel project:** `dipep-admin`  
**Project ID:** `prj_HiOSbbhtoScZcNhbE0X0f1hx5bqy`  
**Repository:** `arfat-alkamly/arfat-alkamly-portfolio`  
**Branch:** `feat/admin-vercel-runtime`  
**Root directory:** `apps/admin`  
**Database:** Neon development branch `br-orange-cake-bhkl0lsz` only

## Deployment architecture

- Frontend: React + Vite, built as static assets by Vercel.
- API: Vercel Node.js Function at `api/[...path].ts`; all `/api/*` requests use this function.
- Authentication: Neon Auth through the same-origin `/api/auth` proxy.
- Database: Neon PostgreSQL development branch, using the least-privilege runtime role `dipep_admin_vercel_runtime`.
- The public Next.js portfolio remains a separate Vercel project and is not modified by this admin project.
- Cloudflare Workers and Render are not deployment targets for DIPEP Admin.

## Vercel environment variables

Configured on the `dipep-admin` project for Production, Preview and Development:

- `DATABASE_URL` — sensitive value, Neon development connection using `dipep_admin_vercel_runtime`.
- `NEON_AUTH_BASE_URL` — Neon Auth development base URL.
- `NEON_AUTH_JWKS_URL` — Neon Auth development JWKS URL.

Do not expose `DATABASE_URL` to the browser or use the database owner role.

## Build settings

- Framework: Vite
- Node.js: 22.x
- Install: `npm install --no-audit --no-fund`
- Build: `npm run build`
- Output: `dist`
- Function region: `fra1`

## Authentication

Neon Auth trusted origins include the Vercel project domain and the admin preview branch domain. Public sign-up remains disabled. The owner account must complete the email OTP verification flow before the first successful sign-in; never change the verification flag manually.

## Data safety

- Neon development only. Do not point the app at the main branch.
- No content records have been imported.
- Generate and review the canonical content manifest before any import.
- Import only after explicit approval using `DIPEP_IMPORT_APPROVED=YES`, and only to development.
- Preserve the AEGIS-TITAN public-summary-only disclosure boundary.
- No R2/media upload is enabled or implied.

## Release controls

- Keep the admin project and its deployment branch separate from the public portfolio project.
- Do not merge the admin branch into `portfolio`.
- Verify preview build, health endpoint, Neon Auth OTP, owner authorization, CRUD, audit logging and route protection before assigning a production domain.
