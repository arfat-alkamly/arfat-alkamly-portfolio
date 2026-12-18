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
| Skills | `app/skills/SkillsExplorer.tsx` and `app/skills/SkillsExplorerEnglish.tsx` | 44 | The actual public UI has bilingual duplicated domain/skill objects and an explicit 44-item filter label. Extract one canonical bilingual source before import. |
| Labs | `data/labs-directory.ts` | 17 | Used by `app/labs/page.tsx` and both localized explorers. This is the active public lab directory. |
| Research ideas | `app/research/page.tsx` + `app/research/ResearchPageEnglish.tsx` | 13 | Arabic and English records are duplicated in separate page modules and paired by stable IDs 01–13. Extract paired translations without changing their factual status. |
| Organization | `app/organizations/edunivora/page.tsx` | 1 organization page | Static bilingual page. Keep organization identity and the user's own contribution distinct from the other founder's identity and work. |
| Profile, education, leadership | `app/about/AboutTabs.tsx`, `app/about/AboutTabsEnglish.tsx`, `app/cv/page.tsx` | Multiple static sections | Duplicated presentation sources; reconcile before treating any one page as the canonical record. |
| Contact/auth/SEO | `app/api/contact`, `app/api/auth/*`, `lib/seo.ts`, `lib/structured-data.ts` | Operational | Keep existing public Google OAuth/contact behavior separate from admin identity. Do not import secrets or operational state as public content. |

## Duplicate or legacy sources — do not import blindly

- `app/cv/page.tsx` contains a second list of 9 credentials, 4 selected projects and 3 skill groups. Treat these as presentation/CV snapshots, not a second source of truth.
- `data/skills.ts` exports grouped skills but is not imported by the current skills route. It must be reconciled against the active 44-item bilingual UI before use.
- `data/labs.ts` contains 5 high-level lab summaries but is not imported by the current labs route. Keep as a legacy/secondary source until its intended role is confirmed.
- English project descriptions are localized in the English explorer rather than in `data/projects.ts`.
- Research records are embedded in two page components rather than a dedicated data module.

## Media inventory

- Project photos: 8 real editorial Unsplash photographs exist for the 8 non-AEGIS project slugs. They are illustrative photographs, not project screenshots or proof of implementation. The source note is `public/projects/photos/SOURCES.md`.
- AEGIS-TITAN has no project photo in the current photo directory. Do not invent one or use a misleading substitute.
- Credential records reference 17 preview images: 9 Cisco/Credly previews and 8 Shira'a workshop images. All 17 referenced image paths were checked and exist in the production repository.
- Nine professional credential records have Credly verification URLs and remote PDF document URLs under the separate `public-certificates-upload` branch. Verify each remote URL's availability and ownership before import; do not assume those PDFs are stored in the current production branch.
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
2. Build one bilingual canonical manifest for projects, credentials, skills, labs, research, profile/education and organization.
3. Compare duplicated CV, English and legacy sources; record field conflicts and missing media.
4. Validate every referenced image, PDF, badge URL and repository URL.
5. Apply ownership, visibility and lifecycle classifications item by item.
6. Produce a dry-run report with source path, source key, target UUID/slug, locale completeness, media resolution and conflicts.
7. Obtain owner review before any content insert/update.
8. Import only into Neon development; retain source references and import batch IDs for reversibility.
9. Do not connect the public website to the new database until the public read model and integration acceptance are complete.

No content records were imported as part of this inventory.