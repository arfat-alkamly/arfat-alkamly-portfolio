# DIPEP — Public Site to Admin Content Traceability

**Date:** 2026-12-23  
**Public source of truth inspected:** `portfolio`  
**Admin source inspected:** `feat/admin-vercel-runtime`  
**Purpose:** Prevent administration features from being invented ahead of approved public-site requirements. This is an audit matrix, not authorization to implement new admin screens or change production.

## 1. Governing rule

The accepted public website and the DIPEP master plan define what the administration must manage. An admin schema type or navigation item does not, by itself, prove that a corresponding public capability exists or is approved.

For every admin-managed content type, maintain this chain:

**Approved requirement → public route/section → canonical content source → content type and fields → admin workflow → API/DB contract → Arabic/English acceptance test.**

Until the chain exists, the admin capability must be marked planned/deferred rather than treated as complete. Generic CRUD infrastructure is not proof that a type-specific management workflow is complete.

## 2. Current public content inventory and admin mapping

| Public route / section | Current public source | Content family | Admin model/workspace candidate | Current traceability status |
|---|---|---|---|---|
| Home `/ar`, `/en` | `app/page.tsx`, `app/HomePageEnglish.tsx`, `data/projects.ts` | Profile summary, featured project, selected work | `profile`, `project`; Profile / Engineering workspaces | Public feature exists; profile source is still page-local and project source is local TypeScript |
| About `/about` | `app/about/*` | Identity, academic journey, leadership, areas of focus | `profile`, potentially `education` and `experience` | Public feature exists; structured field boundaries and DB source are not yet established |
| CV `/cv` | `app/cv/page.tsx` | Education, skills, selected projects, selected credentials, leadership | `profile`, `education`, `experience`, `skill`, `project`, `credential` | Public feature exists; CV includes curated inline lists and must be reconciled with canonical data before admin editing |
| Skills `/skills` | `app/skills/SkillsExplorer.tsx`, `data/skills.ts` | Skill domains, individual skills, level and notes | `skill`; Profile workspace | Public feature exists; current interactive skills catalogue is declared inline in the client component, while a separate skills data module is also present |
| Project directory `/projects` | `app/projects/page.tsx`, `app/projects/*`, `data/projects.ts` | Projects, lifecycle stage, stack, contribution, links | `project`; Engineering workspace | Direct match; public source currently local TypeScript |
| Project details `/projects/[slug]` | `app/projects/[slug]/page.tsx`, detail components and local detail/research maps | Case-study sections, scope, architecture, role, validation, limitations, roadmap, evidence | `project` plus bilingual body sections | Direct match; current detail content is partly stored in page-local maps/components rather than one canonical data record |
| Applied labs `/labs` | `app/labs/page.tsx`, `app/labs/LabsExplorer.tsx`, `data/labs-directory.ts` | Lab records, categories, goals, environment, tools, workflow, safety, outputs | `lab`; Engineering workspace | Direct match; public source currently local data |
| Research `/research` | `app/research/page.tsx` and its English counterpart | Research concepts, status, question, method, expected outcome, tags | `research`; Research workspace | Direct match; public source currently page-local research catalogue |
| Credentials directory `/credentials` | `app/credentials/page.tsx`, `components/CredentialsCenter.tsx`, `data/credentials.ts` | Professional credentials and completed workshops | `credential`; Research workspace | Direct match; canonical shared credential data exists |
| Credential details `/credentials/[slug]` | `app/credentials/[slug]/page.tsx`, `data/credentials.ts` | Credential metadata, issuer, date, program, image, verification URL, skills | `credential` | Direct match; canonical shared credential data exists |
| EduNivora `/organizations/edunivora` | `app/organizations/edunivora/page.tsx` | Organization identity, founders, overview, products/repositories | `organization`; Profile workspace | Organization page exists; content is page-local. Product cards are nested in this page and are not yet evidence of an independent product-management requirement |
| Contact `/contact` | `app/contact/*`, contact form/API | Contact request and communication workflow | No current public-content CRUD type | Treat as a functional/operational workflow; do not add a contact CRM or message-management workspace unless explicitly required by the approved plan |
| Sitemap | `app/sitemap.ts` | Canonical public route inventory | No separate admin workspace | Currently generated from static project/credential datasets and route constants; future integration must include published/public records only |

## 3. Admin model coverage versus public requirements

The admin domain currently declares 14 content types. The following classification is based on the public routes and source inventory inspected on `portfolio`, not on assumptions about future product scope.

| Admin content type | Public-site evidence | Recommended status until formal acceptance |
|---|---|---|
| `profile` | Home and About identity/profile content | CURRENT REQUIREMENT — define canonical fields and bilingual source |
| `education` | About/CV academic information | CURRENT REQUIREMENT — define whether education is a separate record or part of profile |
| `experience` | About/CV leadership and experience content | CURRENT REQUIREMENT only for content actually shown; define exact public field contract |
| `project` | Project directory, featured work, project details | CURRENT REQUIREMENT |
| `skill` | Skills directory and CV skills | CURRENT REQUIREMENT |
| `lab` | Applied labs directory | CURRENT REQUIREMENT |
| `research` | Research directory | CURRENT REQUIREMENT |
| `credential` | Credentials directory and detail pages | CURRENT REQUIREMENT |
| `organization` | EduNivora organization profile | CURRENT REQUIREMENT |
| `product` | Product cards nested within EduNivora; no separate public product route/data contract currently established | DEFER separate CRUD until independent product records/pages are approved |
| `contribution` | No separate contribution route or canonical public data family identified in the inspected inventory | DEFER unless the master plan explicitly requires a public contribution section |
| `publication` | No publications directory or publication detail route identified | DEFER unless an approved publication capability is added to the public site |
| `award` | No awards directory or distinct award record family identified | DEFER unless an approved public requirement exists |
| `achievement` | Some achievements/leadership may appear in About/CV, but no separate achievement catalogue was identified | DEFER separate catalogue; represent only approved facts in the appropriate existing profile/experience section |

The `activity` workspace is an administrative audit/operations concern, not a public content family. Retain it only to the extent required by the approved security and audit requirements. `system` is currently marked planned and must remain disabled until its exact operational requirements and security contracts are accepted.

The `content` and `publishing` workspaces are cross-cutting management views, not additional public content types. They must be limited to the approved content families and lifecycle rules.

## 4. Existing duplication and canonical-source risks

1. **Skills:** the interactive skills explorer declares its domains and skill records inline, while `data/skills.ts` is a separate data source used elsewhere. The CV also maintains curated skill groups. Decide which dataset is canonical and make page/CV views explicit projections from it; avoid parallel independently edited lists.
2. **Projects:** `data/projects.ts` contains the directory-level project records, while project detail sections are also held in local maps/components. A future content model must preserve the detailed case-study sections, not only title/summary/stack.
3. **Credentials:** `data/credentials.ts` is a shared canonical source for the credentials directory, details, sitemap and structured data. The CV's nine selected credentials are a curated subset; model that as an intentional view/filter rather than a second independently maintained credential catalogue.
4. **Labs:** `data/labs-directory.ts` is the current directory source. The repository also contains a legacy `data/labs.ts` file; its usage and retirement status must be checked before deleting or importing it. Do not merge the legacy records into the current directory without reconciliation.
5. **Research and organization:** the current public pages keep substantial content inside page-level components. Their bilingual content and section boundaries must be extracted/normalized deliberately before database import; do not infer field mappings from page text alone.

## 5. Required acceptance gates before admin work is considered complete

For every current requirement:

- Arabic and English public routes display the same accepted record set with complete localized fields.
- Admin create/edit/revision/archive/review/publish/unpublish actions obey the approved lifecycle and authorization rules.
- Public API projection exposes only explicitly allowlisted fields and only published/public records with complete locale data.
- Sitemap and canonical/hreflang metadata include only accepted public records.
- A public page continues to use its existing static fallback until a matching DB record is valid and published; missing/invalid API data must not blank a page.
- Tests cover the public page, admin edit flow, API contract, visibility rules, localization, and regression behavior.
- No admin feature is marked complete merely because a navigation item or generic content list is visible.

## 6. Governance decision

This matrix supports the owner's direction: complete and accept the public website requirements first; then derive the minimum complete administration experience from those requirements. It does not authorize additional admin CRUD screens, production deployment, branch merge, Neon writes, migration application, Vercel environment changes, or DNS changes.

**Recommended immediate next engineering task:** finish the public-site baseline and create the public requirements/acceptance register. After that, update the admin scope and workspace availability flags against this matrix in a separate approved change.
