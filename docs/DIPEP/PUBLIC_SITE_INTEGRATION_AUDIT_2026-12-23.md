# DIPEP Public Site Integration Audit — 2026-12-23

## Executive finding

The public Next.js website and DIPEP Admin currently use separate runtime content sources. The website reads local TypeScript/page modules; it does not fetch from Neon. Admin saves therefore do not update public pages yet.

## Public-site source inventory

| Capability | Public source |
|---|---|
| Home / projects | `data/projects.ts`, home page components |
| Project detail | `app/projects/[slug]/page.tsx` with local `details` and `researchBriefs` objects |
| Skills directory | `app/skills/SkillsExplorer.tsx` hardcoded domain, skill, level and note objects |
| CV skills | `data/skills.ts` |
| Labs | `data/labs-directory.ts` (17 records); legacy `data/labs.ts` (5 records) also exists |
| Credentials | `data/credentials.ts` |
| Research | `app/research/page.tsx` local 13-item catalog |
| About/profile | local page component copy |
| Organizations | `app/organizations/edunivora/page.tsx` local content |
| Media | static `public/**` assets |

## Database reconciliation

- 60 content rows: 9 projects, 17 credentials, 17 labs, 13 research, 4 skill groups.
- 120 translations and 60 revisions.
- All content rows are `draft` and `owner_private`; none are public.
- Credentials/research/skills translations are complete in both locales. Project/lab translations are draft.
- No profile, education, experience or organization content rows exist.
- Managed media tables are empty: media_assets 0, media_translations 0, content_media 0.
- Counts/slugs align with public data families, but provenance and exact payload equivalence remain unproven. No re-import was performed.

## Existing public API

The admin Worker exposes `GET /api/public/content`. It selects only `published` + `public` records with complete translations and applies explicit payload/body allowlists. The allowlists were centralized and expanded to all 14 supported types; project case-study sections are now part of the projection contract.

Because every existing row remains draft/private, the endpoint should return zero records for the current dataset. This is correct behavior; do not change publication states just to make a test show content.

## Integration blockers

1. The public Vercel project currently has no environment variables configured.
2. The admin Preview is protected; it is not a suitable unauthenticated API origin for the public site.
3. The prior admin Production deployment is in ERROR on an older commit due to missing Vite output directory; current Preview rebuild must be checked before choosing a stable API origin.
4. Project detail sections exist in static page code but are not populated in DB body translations.
5. Skills UI requires per-skill level and note fields; DB skill payload currently stores string arrays.
6. Profile/education/experience/organization records and managed media links are absent.

## Safe target design

- Server-only Next.js adapter calls a stable public projection endpoint; browser code never receives a DB URL, auth secret or admin token.
- Static records remain fallback until the matching DB record is published, public, locale-complete and shape-valid.
- Merge by stable slug to support gradual migration without blank pages or content loss.
- Test each locale and page adapter independently.
- Validate owner edit/revision/review/publish/unpublish/rollback and public render in Preview before any Production cutover.
- Do not alter the protected `portfolio` branch, Production settings, DB data or Auth settings during this phase.

## Current change boundaries

The public branch `portfolio` was read only. Admin API/schema changes are on `feat/admin-vercel-runtime`. The separate branch `test/dipep-public-integration` was created from `portfolio` and now contains the first project-content integration slice: a server-only public API adapter with strict endpoint/response validation, slug-based merge over static fallbacks, and wiring for the home, project directory and project detail views. The branch has six contract tests and a scoped CI workflow; run 6 passed Typecheck, Unit Tests and Next.js Build. Its Vercel Preview reached READY. The API URL is not configured, so it continues to render the existing static content. No production deployment, merge, database write or public environment change occurred.


## Addendum — first project integration slice

- Test branch: `test/dipep-public-integration`, commit `e2699c84acda50ee84e9b99f086707917b28e7d4`.
- Server-side adapter uses `DIPEP_PUBLIC_CONTENT_API_URL` only when configured; it rejects untrusted hosts and non-exact API paths, validates response shape, and never sends browser credentials or a database URL.
- The home featured-project list, project directory, project metadata and project detail lookup use published API records when available, while retaining static content for missing/invalid records.
- Contract tests: six tests, all passed in GitHub Actions run 6. Next.js build and TypeScript check passed.
- Preview: https://arfat-git-test-dipep-public-integration-arfat-alkamly.vercel.app (READY). Since no API URL is configured, this is a static-fallback Preview, not proof of live DB integration.
- Admin CI run 79 passed after separating admin UI/tooling from the public Next.js typecheck. Admin Vercel Preview commit 427480c reached READY; the latest 60073b5 Preview was still building/queued.
- Production site remains on `portfolio` HEAD `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`. No Production deployment or merge.
