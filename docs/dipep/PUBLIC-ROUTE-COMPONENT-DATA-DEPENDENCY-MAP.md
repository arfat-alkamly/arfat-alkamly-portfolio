# DIPEP — Public Route, Component & Data Dependency Map

**Task:** S0-01  
**Baseline:** `portfolio` at `a2d5b71665fc88e3b69d418a09ea0da4d8e46478`  
**Assessment:** Recursive repository tree + route import inspection + existing runtime smoke test review  
**Status:** Source map complete for current App Router page entries; deeper nested component and visual verification remains scoped as noted  
**Runtime changes:** None

## 1. Shared routing and application shell

| Concern | Source | Responsibility |
|---|---|---|
| Locale routing | `middleware.ts` | Maps public locale prefixes and locale cookie behavior; excludes API/static paths from locale handling |
| Root layout | `app/layout.tsx` | Document language/direction, global metadata, shared shell and Person structured data |
| Shared header | `components/SiteHeader.tsx` | Main navigation and locale-aware links |
| Shared footer | `components/SiteFooter.tsx` | Global footer and external profile links |
| SEO helpers | `lib/seo.ts` | Localized canonical and alternate metadata helpers |
| Structured data | `lib/structured-data.ts` | Person, project and credential JSON-LD helpers |
| Discovery | `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt/route.ts` | Sitemap, crawler policy and machine-readable site overview |

The route entries read the locale cookie through `next/headers` and render the Arabic or English presentation where applicable. The default locale remains Arabic.

## 2. Public page route-to-component map

| Route family | Page entry | Primary components | Data/content source | Locale handling |
|---|---|---|---|---|
| Home | `app/page.tsx` | Inline Arabic composition; `app/HomePageEnglish.tsx` | `data/projects.ts` plus locale-specific editorial copy embedded in page components | Arabic/English branches |
| About | `app/about/page.tsx` | `AboutTabs`, `AboutTabsEnglish` | Primarily route/component-local content; no shared profile data module identified at entry point | Arabic/English components |
| CV | `app/cv/page.tsx` | `CVPrintToolbar` | `data/projects.ts`; skills and credential snapshots are currently declared inside `app/cv/page.tsx` | One page with localized content dictionary |
| Skills | `app/skills/page.tsx` | `SkillsExplorer`, `SkillsExplorerEnglish` | `data/skills-directory.ts` (`skillDomainsAr`, `skillDomainsEn`) | Shared bilingual data with separate Arabic/English explorers |
| Projects directory | `app/projects/page.tsx` | `ProjectsPageArabic`, `ProjectsExplorerEnglish` | `data/projects.ts` (`projects`, `projectFilters`) | Shared records; locale-specific presentation |
| Project detail | `app/projects/[slug]/page.tsx` | `ProjectDetailEnglish`, `AegisTitanProfile`, `ProjectVisualShowcase` | `data/projects.ts`, route-local `details` and `researchBriefs`, `lib/structured-data.ts` | Shared route and data; Arabic detail rendered inline, English via component |
| Labs directory | `app/labs/page.tsx` | `LabsExplorer`, `LabsExplorerEnglish` | `data/labs-directory.ts` (`labs`, `labFilters`) | Shared records; separate locale explorers |
| Research | `app/research/page.tsx` | `ResearchPageEnglish`; Arabic content in page entry | Route-local Arabic/English research content | Arabic/English components |
| Credentials directory | `app/credentials/page.tsx` | `CredentialsCenter` → `CredentialsDirectory` | `data/credentials.ts`; `lib/structured-data.ts` | Shared records with localized fields |
| Credential detail | `app/credentials/[slug]/page.tsx` | Inline detail page; Next Image; optional Credly embed | `data/credentials.ts` (`allCredentials`, `getCredential`) | Shared route with locale-selected fields |
| EduNivora profile | `app/organizations/edunivora/page.tsx` | Route-local layout and styles | Route-local content and assets; no shared organization record identified | Locale-selected content in the same page |
| Contact | `app/contact/page.tsx` | `ContactPageEnglish`, `ContactForm` | Route-local channel details; form posts to contact API | Arabic/English components |

## 3. Legacy AEGIS-TITAN routes

The following route entries are redirects, not separate public content pages:

| Legacy route | Redirect destination |
|---|---|
| `/aegis-titan` | `/projects/aegis-titan` |
| `/aegis-titan/architecture` | `/projects/aegis-titan` |
| `/aegis-titan/modules` | `/projects/aegis-titan` |
| `/aegis-titan/operations` | `/projects/aegis-titan` |
| `/aegis-titan/roadmap` | `/projects/aegis-titan` |

Do not reintroduce these as independent public pages without an approved content and confidentiality review.

## 4. API route inventory

| API route | Source | Purpose / observed boundary |
|---|---|---|
| `/api/auth/google` | `app/api/auth/google/route.ts` | OAuth initiation |
| `/api/auth/google/callback` | `app/api/auth/google/callback/route.ts` | OAuth callback and validation |
| `/api/auth/session` | `app/api/auth/session/route.ts` | Session status |
| `/api/contact` | `app/api/contact/route.ts` | Authenticated contact submission, origin/input checks, rate limits and downstream forwarding |

API routes are outside locale-prefixed page routing. Their authentication and abuse-control details are tracked in the S0-03 security/privacy matrix.

## 5. Shared and duplicated content dependencies

### Confirmed shared dependencies
- Projects: `data/projects.ts` feeds project directory/detail, CV, homepage count/featured project, sitemap and project JSON-LD.
- Credentials: `data/credentials.ts` feeds credential directory/detail, sitemap and credential JSON-LD.
- Labs: `data/labs-directory.ts` feeds both localized lab explorers.
- SEO: `lib/seo.ts` is imported by the main localized content routes.
- Structured data: `lib/structured-data.ts` is consumed by layout/project/credential surfaces.

### Confirmed duplication / source ambiguity
- `data/labs.ts` declares five smaller legacy records; the 2026-12-25 repository-wide TypeScript/JavaScript source import scan found no code consumer. Keep it untouched pending owner disposition; possible topic overlap with the 17-record active directory is not proof of record equivalence.
- CV defines 32 curated skill entries in three inline groups in `app/cv/page.tsx`; both Skills explorers import `data/skills-directory.ts` (44 entries per locale across seven matching domains). `data/skills.ts` is an 81-entry legacy catalogue with no code import consumer found in the repository-wide source scan. Preserve the CV's editorial selection and legacy catalogue until owner disposition.
- Project presentation copy exists in homepage and explorer/detail components in addition to canonical `data/projects.ts` records.
- Research, About, Contact, CV, and EduNivora contain significant route-local editorial content rather than one shared structured source.

## 6. Media and external dependency surfaces

- Credential previews are local public assets under `public/certificates/previews/**`; credential records also reference issuer verification URLs and optional PDF documents.
- Project directory visuals and detail showcases are served from local project assets; per-project images are resolved from the project slug.
- The global CSP includes specific external origins, including Credly; any origin addition/removal requires a purpose and consumer review.
- External services observed in source include Google OAuth, Formspree, Redis-backed audit/rate-limit paths, Credly embeds/verification, GitHub repositories, LinkedIn, ORCID and Telegram.
- This is a source inventory, not a vendor privacy or penetration-test report.

## 7. Runtime verification evidence

The existing `scripts/security-smoke.mjs`:
- Reads `/sitemap.xml` and enumerates its localized route locations.
- Requests every sitemap route in bounded batches.
- Asserts HTTP 200, canonical URL, HTML `lang`/`dir`, hreflang alternates, Open Graph and Twitter metadata.
- Checks unique social image assets and baseline CSP/security headers.

The script is run by `portfolio-ci.yml` after the production build and local Next server startup. GitHub Actions runs for PR #53 and PR #54 completed successfully, including the runtime smoke workflow. This is CI verification of the tested PR source, not proof of production deployment behavior.

A separate bounded Vercel Preview sample retrieved eight Arabic/English route pairs and the discovery endpoints successfully. The full route browser/visual matrix remains pending; no keyboard or assistive-technology audit is claimed by this route map.

## 8. Ownership and change-impact guidance

| Area | Primary ownership for future parallel work | Avoid concurrent edits to |
|---|---|---|
| Routing, locale, layout and shared nav | Architecture / localization | `middleware.ts`, `app/layout.tsx`, `SiteHeader.tsx` |
| Projects | Projects/content integrity | `data/projects.ts`, project directory/detail components |
| Credentials | Credentials/content integrity | `data/credentials.ts`, credential components |
| Labs | Labs experience | `data/labs-directory.ts`, both lab explorers |
| Skills and CV | Skills/CV experience | `app/skills/**`, `app/cv/**`, `data/skills-directory.ts` |
| Research and organization | Editorial/content provenance | `app/research/**`, `app/organizations/**` |
| Contact and auth | Security/API | `app/contact/**`, `app/api/auth/**`, `app/api/contact/**` |
| SEO and discovery | SEO/metadata | `lib/seo.ts`, `lib/structured-data.ts`, `app/sitemap.ts`, route metadata |

Any future parallel execution must keep file ownership disjoint or coordinate sequentially when shared files are unavoidable.

## 9. Limitations and remaining work

- The source map covers all 17 App Router page entries found in the recursive baseline tree and the four API route files.
- Nested component-level imports were sampled for the main route families, not exhaustively traversed for every leaf component.
- No full production-domain route crawl, cross-device visual comparison, keyboard audit, screen-reader audit or active DAST was performed in this task.
- The source map does not validate the factual truth of every profile, project, research or organization claim; claim-level provenance is tracked separately under S0-04.
- Current production deployment identity and Preview deployment limits remain separate S0-02 operational evidence.

## 10. Change impact and rollback

Documentation-only:
- No application code, content, dependencies, workflows, Vercel settings, environment variables, DNS, Neon or production behavior changed.
- Rollback: revert this documentation-only commit/PR.

## 11. Status

**S0-01: Route and source inventory substantially complete.** All 17 page entries, five legacy redirects, four API routes, main data dependencies, duplicate sources and CI smoke coverage are mapped. Full nested component traversal and full visual/browser matrix remain open and must be tracked as explicit limitations rather than silently treated as complete.


## 10. Legacy source scan closure — 2026-12-25

A recursive scan of the current integration tree (188 tracked entries; 69 TypeScript/JavaScript source files) found no code import consumer for `data/skills.ts` or `data/labs.ts`. Active imports are now recorded precisely: Skills explorers use `data/skills-directory.ts`; Labs page uses `data/labs-directory.ts`; both lab explorers use its `LabRecord` type; English lab explorer additionally uses `data/labs-directory.en.ts`. CV skills are inline in `app/cv/page.tsx` and are not sourced from `data/skills.ts`.

The scan is source-level only. It does not authorize deletion, migration or merging; owner disposition and review of the 81-entry legacy skill catalogue and five legacy lab records remain open. No route, runtime or content changes were made by this scan.
