# Public Site SEO Fix Log — 2026-12-23

## Scope

Read-only audit findings were translated into an isolated fix branch. The production branch `portfolio` was not modified. No production deployment, database write, environment-variable change, or DNS change was performed.

## Changes implemented

| Finding | Change | State |
|---|---|---|
| `/llms.txt` returned 404 | Added an App Router text route at `app/llms.txt/route.ts` with a factual site index, discovery links, plain-text response headers, cache policy, and `nosniff` | Implemented; route appears in the successful latest-HEAD build manifest; HTTP response awaits protected-preview access |
| Root `/` did not issue the approved Arabic canonical redirect | Middleware returns HTTP 308 to `/ar` for the exact root path | Implemented; runtime redirect response not yet externally inspected |
| Twitter metadata inherited generic homepage values | Added locale-aware page titles/descriptions and explicit social images across home, about, CV, skills, projects index/details, labs, research, credentials index/details, contact, and EduNivora | Implemented; latest-HEAD TypeScript and production build passed |
| Open Graph metadata did not consistently identify the page URL | Added page-specific title, description, canonical page URL, and explicit image for each affected page; credential details use their own certificate image | Implemented; latest-HEAD TypeScript and production build passed |
| Nested metadata could replace parent social-image defaults | Explicitly supplied Open Graph and Twitter images in page-level metadata objects rather than relying on parent layout inheritance | Source-reviewed across all 12 metadata-bearing route files |

## Source-level review

- `localizedAlternates()` builds locale-specific canonical URLs and `ar`, `en`, and `x-default` language alternates.
- The root redirect is limited to the exact `/` path.
- Middleware matcher excludes dotted paths, so `/llms.txt` bypasses locale rewriting and reaches its App Router route.
- The about-page portrait image path is already used by the existing page UI.
- The shared social preview image route exists at `app/opengraph-image.tsx`.
- The sitemap continues to enumerate the existing localized pages, project details, and credential details; no invented content types or new public sections were added.

## Branch and review

- Base branch: `portfolio`
- Base commit: `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`
- Fix branch: `fix/public-seo-metadata-2026-12`
- Pull request: [#43 — draft review](https://github.com/arfat-alkamly/arfat-alkamly-portfolio/pull/43)
- The branch is directly based on the current `portfolio` base; no base commits are missing.
- The PR is draft only, open for review, and not merged.

## Latest-HEAD CI evidence

The exact PR head at the time of this verification was `555880b27e8c7bcf780108ea7b6fa11c72775f49`.

- GitHub Actions run `51326254427`: **success**. Dependency installation, TypeScript validation, and production build all completed successfully.
- GitHub Actions run `51326254447`: **success**. Dependency installation and production build completed successfully.
- The production build log includes `/llms.txt`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml`, and the Next.js middleware.
- The build generated all 53 static pages successfully.
- These CI results validate the source at the PR head. They do not prove live HTTP behavior or rendered metadata in the protected Vercel Preview.

## Vercel deployment evidence and limits

### Earlier successful Preview builds

- Public Preview `dpl_EhAq2zrGyn76vrtZgPqPBg8jbhJT` reached `READY`; its build log reported successful compilation and included `/llms.txt`, `/robots.txt`, and `/sitemap.xml`.
- Preview `dpl_5KXXuUM8eAifHttH76cBLqsxHR8t` reached `READY` for an earlier intermediate commit. Its log reports Next.js compilation in 4.7 seconds, lint/type validation, and generation of all 53 static pages.
- The latest Vercel deployment request for the exact PR head could not be created because the Vercel team reached its daily deployment API limit (`api-deployments-free-per-day`, retry after 24 hours). The Vercel status checks therefore show a quota failure, not a reported TypeScript or Next.js compilation error.

### Protected Preview access

- External preview fetches returned `login_required` because Vercel Deployment Protection is enabled.
- Browser-based inspection could not be started because the TinyFish wallet balance was insufficient.
- Therefore HTTP 308, `Location: /ar`, `/llms.txt` HTTP status/content type/body, and rendered metadata values remain unverified. No claim is made that all 72 sitemap URLs return HTTP 200.

## Separate admin project

- The `dipep-admin` Vercel project failed for this public-site branch because its configured Root Directory is `apps/admin`, which is absent from the `portfolio` base branch.
- This is a separate project configuration/source mismatch, not a failure of the public `arfat` Next.js build. No admin project settings or source were changed in this task.

## Deferred verification

- Obtain authorized access to the protected Preview and validate root HTTP 308 and `Location: /ar`.
- Confirm `/llms.txt` returns HTTP 200 and `text/plain; charset=utf-8`.
- Inspect canonical, Open Graph, and Twitter tags in both Arabic and English.
- Validate all 72 sitemap URLs against HTTP status and rendered metadata.
- Run responsive, accessibility, interaction, and performance checks in the appropriate DIPEP phase.

## Change control

- No merge to `portfolio`.
- No production deployment or alias promotion.
- No database, environment-variable, DNS, or Vercel project-setting changes.
