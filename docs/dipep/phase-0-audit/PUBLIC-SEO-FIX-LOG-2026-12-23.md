# Public Site SEO Fix Log — 2026-12-23

## Scope

Read-only audit findings were translated into a separate fix branch. The production branch `portfolio` was not modified. No production deployment, database write, environment-variable change, or DNS change was performed.

## Changes implemented on this branch

| Finding | Change | State |
|---|---|---|
| `/llms.txt` returned 404 | Added an App Router text route at `app/llms.txt/route.ts` with a concise, factual site index and discovery links | Implemented; route included in successful Next.js build; HTTP response still needs preview access |
| Root `/` did not issue the approved Arabic canonical redirect | Middleware now returns HTTP 308 to `/ar` for the exact root path | Implemented; HTTP redirect behavior not yet externally verified |
| Twitter metadata inherited generic homepage values | Added page-specific Twitter title and description to home, about, CV, skills, projects index, project details, labs, research, credentials index/details, contact, and EduNivora | Implemented; compile passed; rendered metadata still needs preview access |
| Open Graph metadata did not consistently identify the page URL | Added page-specific title/description and explicit URLs on the affected page metadata | Implemented; compile passed; rendered metadata still needs preview access |

## Branch and baseline

- Base branch: `portfolio`
- Base commit: `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`
- Fix branch: `fix/public-seo-metadata-2026-12`
- Branch HEAD when this verification was recorded: `c7fffae56325a82aec887bcc17bc064f086b0d74`
- The fix branch is 15 commits ahead and 0 behind the base.

## Verification results

### Public Vercel project — `arfat`

- Deployment ID: `dpl_EhAq2zrGyn76vrtZgPqPBg8jbhJT`
- Preview URL: `https://arfat-m1yax34dh-arfat-alkamly.vercel.app`
- Branch alias: `https://arfat-git-fix-public-seo-metadata-2026-12-arfat-alkamly.vercel.app`
- Deployment state: `READY`.
- Build log reports `Compiled successfully in 4.1s` and `Build Completed in /vercel/output [34s]`.
- Build route manifest includes `/llms.txt`, `/robots.txt`, and `/sitemap.xml`.
- GitHub combined status for the public `arfat` deployment is `success`.
- External preview fetch attempts returned `login_required` for all tested paths because Vercel Deployment Protection is enabled. Therefore the HTTP 308, text content type/body, page metadata, and route rendering are NOT claimed as verified.

### Separate admin Vercel project — `dipep-admin`

- Its deployment for this branch failed during build-container initialization with `NOW_SANDBOX_WORKER_ROOTDIR_NOT_EXIST`: configured Root Directory `apps/admin` does not exist in this public-site branch.
- This is a separate Vercel project and not a failure of the public `arfat` build. The admin project's settings and source were not changed as part of this SEO task.
- Do not treat the admin deployment failure as a regression introduced in the public site; it reflects that this branch is based on `portfolio`, which does not contain `apps/admin`.

## Deferred verification

- Obtain authorized access to the protected Preview, then validate root HTTP 308 and `Location: /ar`.
- Confirm `/llms.txt` returns HTTP 200 and `text/plain; charset=utf-8`.
- Inspect page-level canonical, Open Graph, and Twitter tags in Arabic and English.
- Validate all 72 sitemap routes against HTTP status and rendered page metadata on the Preview.
- Run responsive, accessibility, interaction, and performance checks at the appropriate project phase.

## Change control

- No merge to `portfolio`.
- No production deployment or alias promotion.
- No database, environment-variable, DNS, or Vercel project-setting changes.
