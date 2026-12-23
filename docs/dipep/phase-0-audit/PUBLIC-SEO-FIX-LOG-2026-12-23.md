# Public Site SEO Fix Log — 2026-12-23

## Scope

Read-only audit findings were translated into an isolated fix branch. The production branch `portfolio` was not modified. No production deployment, database write, environment-variable change, or DNS change was performed.

## Changes implemented

| Finding | Change | State |
|---|---|---|
| `/llms.txt` returned 404 | Added an App Router text route at `app/llms.txt/route.ts` with a concise, factual site index, discovery links, explicit plain-text content type, cache policy, and `nosniff` | Implemented; route appears in a successful build manifest; HTTP response still awaits authorized preview access |
| Root `/` did not issue the approved Arabic canonical redirect | Middleware returns HTTP 308 to `/ar` for the exact root path | Implemented; redirect response has not been externally inspected |
| Twitter metadata inherited generic homepage values | Added locale-aware page titles/descriptions and explicit social images across home, about, CV, skills, projects index/details, labs, research, credentials index/details, contact, and EduNivora | Implemented in source; full latest-commit build still pending |
| Open Graph metadata did not consistently identify the page URL | Added page-specific title, description, canonical page URL, and an explicit image for each affected page; credential details use their own certificate image | Implemented in source; full latest-commit build still pending |
| Nested metadata could replace parent social-image defaults | Explicitly supplied Open Graph and Twitter images in page-level metadata objects rather than relying on parent layout inheritance | Source-reviewed across all 12 metadata-bearing route files |

## Source-level review

- `localizedAlternates()` builds locale-specific canonical URLs and `ar`, `en`, and `x-default` language alternates.
- The root redirect is limited to the exact `/` path.
- Middleware matcher excludes dotted paths, so `/llms.txt` bypasses locale rewriting and reaches its App Router route.
- The about-page portrait image path is already used by the existing page UI.
- The shared social preview image route exists at `app/opengraph-image.tsx`.
- The sitemap continues to enumerate the existing localized pages, project details, and credential details; no invented content types or new public sections were added.

## Branch and baseline

- Base branch: `portfolio`
- Base commit: `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`
- Fix branch: `fix/public-seo-metadata-2026-12`
- Latest source-code commit: `03c3b312820dd03d071a85b9a5dc17ac95004464`\n- Latest branch commit (documentation update): `513de99dd64e696541cecd336210dc3e0a310e28`
- Branch comparison confirms no commits missing from the `portfolio` base at the time of review.
- Changed source scope remains limited to 14 public-site files plus this log.

## Build and deployment evidence

### Successful Preview builds

- Earlier public Preview `dpl_EhAq2zrGyn76vrtZgPqPBg8jbhJT` reached `READY`; its build log reported successful compilation and included `/llms.txt`, `/robots.txt`, and `/sitemap.xml` in the route manifest.
- Preview `dpl_5KXXuUM8eAifHttH76cBLqsxHR8t` reached `READY` for commit `1a60a0932cd9d9b7feabcb3b47295eba85000a91`. Its log reports Next.js compilation in 4.7 seconds, lint/type validation, and generation of all 53 static pages.
- Important scope limit: the latter deployment predates the final social-image additions to project detail and projects index. It does not validate the latest branch HEAD.

### Latest commit checks

- GitHub combined status for latest source commit `03c3b312820dd03d071a85b9a5dc17ac95004464` reports Vercel checks as failed with a Vercel `build-rate-limit` target. This is a deployment quota/rate-limit result, not a reported TypeScript or Next.js compilation error.
- Therefore the latest source changes have been reviewed and written, but a successful build for the exact latest HEAD is not yet claimed.

### Protected Preview access

- External preview fetches returned `login_required` because Vercel Deployment Protection is enabled.
- The browser-based inspection could not be started because the TinyFish wallet balance was insufficient.
- Therefore HTTP 308, `Location: /ar`, `/llms.txt` HTTP status/content type/body, and rendered metadata values remain unverified. No claim is made that all 72 sitemap URLs return HTTP 200.

## Separate admin project

- The `dipep-admin` Vercel project failed for this public-site branch because its configured Root Directory is `apps/admin`, which is absent from the `portfolio` base branch.
- This is a separate project configuration/source mismatch, not a failure of the public `arfat` Next.js build. No admin project settings or source were changed in this task.

## Deferred verification

- Build the exact latest branch HEAD after the Vercel build quota permits.
- Obtain authorized access to the protected Preview and validate root HTTP 308 and `Location: /ar`.
- Confirm `/llms.txt` returns HTTP 200 and `text/plain; charset=utf-8`.
- Inspect canonical, Open Graph, and Twitter tags in both Arabic and English.
- Validate all 72 sitemap URLs against HTTP status and rendered metadata.
- Run responsive, accessibility, interaction, and performance checks in the appropriate DIPEP phase.

## Change control

- No merge to `portfolio`.
- No production deployment or alias promotion.
- No database, environment-variable, DNS, or Vercel project-setting changes.
