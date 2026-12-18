# DIPEP — Existing Content Source Inventory

**Inspected branch:** `portfolio`  
**Inspected commit:** `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`  
**Inventory date:** 2026-12-19  
**Purpose:** prevent duplicate, stale, incomplete or misattributed records during CMS migration.

## Canonical source candidates

| Content family | Current canonical source | Current records | Notes |
|---|---|---:|---|
| Projects | `data/projects.ts` | 9 | Used by the projects route; contains category, label, summary, stack, status, contribution, repository and lifecycle metadata. English presentation adds localized copy in `app/projects/ProjectsExplorerEnglish.tsx`. |
| Credentials | `data/credentials.ts` | 17 | Used through `components/CredentialsCenter.tsx`; includes 9 Cisco/Credly professional records and 8 Shira'a workshops, image paths and verification/document links where present. |
| Skills | `data/skills-catalog.ts` | 44 | Canonical bilingual catalogue extracted from the active Arabic/English explorers; both public components now consume this shared source. |
| Project translations | `data/project-translations.ts` | 9 | Canonical English label, summary, status and contribution copy keyed by project slug. |
| Lab translations | `data/lab-translations.ts` | 17 | Canonical English title, category and summary keyed by lab ID; detailed English lab procedures remain summary-only. |
| Labs | `data/labs-directory.ts` | 17 | Used by `app/labs/page.tsx` and both localized explorers. This is the active public lab directory. |
| Research ideas | `data/research-catalog.ts` | 13 | Canonical bilingual catalogue extracted from the paired Arabic/English pages; both public components now consume it. |
| Organization | `app/organizations/edunivora/page.tsx` | 1 organization page | Static bilingual page. Keep organization identity and the user's own contribution distinct from the other founder's identity and work. |
| Profile, education, leadership | `app/about/AboutTabs.tsx`, `app/about/AboutTabsEnglish.tsx`, `app/cv/page.tsx` | Multiple static sections | Duplicated presentation sources; reconcile before treating any one page as the canonical record. |
| Contact/auth/SEO | `app/api/contact`, `app/api/auth/*`, `lib/seo.ts`, `lib/structured-data.ts` | Operational | Keep existing public Google OAuth/contact behavior separate from admin identity. Do not import secrets or operational state as public content. |

## Duplicate or legacy sources — do not import blindly

- `app/cv/page.tsx` contains a second list of 9 credentials, 4 selected projects and 3 skill groups. Treat these as presentation/CV snapshots, not a second source of truth.
- `data/skills.ts` exports grouped skills but is not imported by the current skills route. It must be reconciled against the active 44-item bilingual UI before use.
- `data/labs.ts` contains 5 high-level lab summaries but is not imported by the current labs route. Keep as a legacy/secondary source until its intended role is confirmed.
- Project English copy is now centralized in `data/project-translations.ts` and consumed by the English explorer.
- Lab English title/category/summary copy is now centralized in `data/lab-translations.ts`; detailed procedure translations are not yet complete.
- Research records are now centralized in `data/research-catalog.ts` and consumed by both language components.
- The active import inventory now covers 103 candidate records: 1 profile, 1 education, 1 leadership experience, 9 projects, 17 credentials, 44 skills, 17 labs and 13 research records.
- The CV now derives projects, project contributions, professional credentials, all skill groups, education and leadership from canonical data modules; its selected-project set and executive-summary copy remain CV presentation configuration.
- The current CMS import preparation scripts are `apps/admin/scripts/build-content-manifest.mjs` and `apps/admin/scripts/import-content-manifest.mjs`. The import script is dry-run by default and requires both `--apply` and `DIPEP_IMPORT_APPROVED=YES` to write.

## Media inventory

- Project photos: 8 real editorial Unsplash photographs exist for the 8 non-AEGIS project slugs. They are illustrative photographs, not project screenshots or proof of implementation. The source note is `public/projects/photos/SOURCES.md`.
- AEGIS-TITAN has no project photo in the current photo directory. Do not invent one or use a misleading substitute.
- Credential records reference 17 preview images: 9 Cisco/Credly previews and 8 Shira'a workshop images. All 17 referenced image paths were checked and exist in the production repository.
- The source reconciliation covers 103 candidate records: 1 profile, 1 education, 1 leadership experience, 9 projects, 17 credentials, 44 skills, 17 labs and 13 research ideas. No content records have been inserted into Neon.
- All 9 professional credential PDF URLs on the separate `public-certificates-upload` branch were fetched on 2026-12-19 and returned HTTP 200 with `application/pdf`; all 9 Credly verification pages also returned HTTP 200 and displayed the matching credential title and recipient. The Introduction to Cybersecurity PDF itself does not display a recipient in extracted text, but its Credly page identifies the recipient. These remote PDFs are not stored in the current production branch.
- Never use an image as evidence of a feature or interface unless it is an actual, attributable screenshot.

## Ownership, visibility and lifecycle rules

- Projects and credentials require per-record ownership basis; external issuers and organizations are not owned by the user.
- EduNivora must remain an organization/founding relationship, not be represented as an ordinary solo project.
- AEGIS-TITAN import is restricted to its public high-level description, never internal architecture, modules, operating details or sensitive research notes.
- Preserve each project's documented stage; do not translate `starting`, `in-progress` or `completed` into stronger claims such as production-ready.
- Research status labels are preserved as stated; do not turn an idea or preparation state into a completed publication.
- Public website data remains the factual source until the owner reviews the mapped import report.

## Import sequence

1. Extract the active source objects without modifying public presentation.
2. Build one bilingual canonical manifest for profile, education, leadership experience, projects, credentials, skills, labs and research. Organization/founder relationships remain separately governed and are not included in this 103-record batch.
3. Compare duplicated CV, English and legacy sources; record field conflicts and missing media.
4. Validate every referenced image, PDF, badge URL and repository URL.
5. Apply ownership, visibility and lifecycle classifications item by item.
6. Produce a dry-run report with source path, source key, target UUID/slug, locale completeness, media resolution and conflicts.
7. Generate the dry-run report and obtain owner review before any content insert/update.
8. Import only into Neon development; retain source references and import batch IDs for reversibility.
9. Do not connect the public website to the new database until the public read model and integration acceptance are complete.

No content records were imported as part of this inventory.