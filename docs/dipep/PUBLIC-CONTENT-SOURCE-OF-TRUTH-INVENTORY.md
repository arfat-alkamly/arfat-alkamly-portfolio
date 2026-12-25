# DIPEP — Public Content Source-of-Truth Inventory & Contract

**Task:** S0-04  
**Scope:** Current public website content only  
**Baseline:** `portfolio` at `a2d5b71665fc88e3b69d418a09ea0da4d8e46478`  
**Assessment type:** Repository source/import inspection  
**Status:** Initial inventory; requires owner content review  
**Runtime changes:** None

## 1. Purpose

Record where public content currently lives, which routes consume it, and where duplication or ambiguity exists before any future CMS or data-model changes. This document is not a migration instruction and does not authorize changing factual content.

The content contract must preserve owner-approved facts, Arabic/English parity, stable route slugs, attribution, verification links, publication status, and confidentiality boundaries.

## 2. Confirmed source map

| Content family | Current source of truth observed | Consumers / usage | Assessment |
|---|---|---|---|
| Projects | `data/projects.ts` | `app/projects/page.tsx`, project explorers, project detail route, CV, sitemap, project JSON-LD | Centralized source for the nine project records currently declared in this file. Some locale-specific presentation copy is separately authored in English UI components. |
| Credentials | `data/credentials.ts` | `components/CredentialsCenter.tsx`, credential directory/detail route, sitemap, `lib/structured-data.ts` | Centralized typed records with bilingual fields, issuer, date, verification/document URLs and skills. |
| Labs | `data/labs-directory.ts` | `app/labs/page.tsx`, Arabic and English lab explorers | Active typed source for the current lab directory. |
| Legacy / alternate labs | `data/labs.ts` | No code import consumer found in the 2026-12-25 repository-wide TypeScript/JavaScript source scan | Five compact legacy records remain alongside the 17-record active directory. Preserve pending owner disposition; do not merge or delete automatically. |
| Skills | `data/skills-directory.ts` (directory); inline groups in `app/cv/page.tsx` (CV) | Both Skills explorers; CV page | Separate presentation sources. `data/skills.ts` is an 81-entry legacy catalogue; the repository-wide TypeScript/JavaScript import scan found no code consumer. Owner disposition remains pending. |
| Research | `app/research/page.tsx`, `app/research/ResearchPageEnglish.tsx` | Arabic/English research routes | Content is currently embedded in locale-specific page components; no dedicated shared research data module identified in the inspected route imports. |
| Organization — EduNivora | `app/organizations/edunivora/page.tsx` and route-local assets/styles | Arabic/English organization profile | Content appears route-local rather than backed by a shared organization record. Verify both locales and claims before extracting a data model. |
| Profile / About | `app/about/**`, home page components, CV page | About, home, CV | Content is distributed across route components and locale-specific presentation. A full claim-level source/provenance map remains needed. |
| Home page | `app/page.tsx`, `app/HomePageEnglish.tsx` | Arabic and English home routes | Locale-specific composition; English homepage also contains snapshot counts/claims and project-specific copy. Verify every numeric/factual claim against authoritative sources before changing. |

## 3. Important duplication and drift risks

### 3.1 Labs source ambiguity

Two files declare lab records:
- `data/labs-directory.ts` exports the richer `LabRecord` model and is imported by `app/labs/page.tsx`.
- `data/labs.ts` exports a five-record legacy `Lab` model; no code import consumer was found in the 2026-12-25 repository-wide TypeScript/JavaScript source scan.

Required action before cleanup: run a full repository reference scan including dynamic imports, tests, scripts and build tooling. Then compare the five legacy records with active directory records and retain any unique owner-approved content. Do not delete or merge solely because one route does not import the file.

### 3.2 Skills page vs CV skills

The CV defines `skillGroups` inline in `app/cv/page.tsx`. Both Skills explorers import `data/skills-directory.ts`; the Skills route entry imports the explorers. `data/skills.ts` remains an 81-entry legacy catalogue with no code import consumer found in the 2026-12-25 source scan. This indicates separate content paths. Before unification:
- Inventory the skills embedded in both explorers.
- Compare labels, category groupings, language parity and count.
- Confirm owner-approved proficiency claims and remove no content without review.
- Establish one canonical typed record source only after parity mapping.

### 3.3 Project presentation copy

The project records are centralized, but the English homepage and project explorer include additional presentation copy keyed by slug. This can drift from the canonical project summary/status. A future refactor should distinguish:
- Factual project record fields.
- Locale-specific editorial presentation.
- UI-only labels and artwork mappings.

Do not flatten these into one untyped string map.

### 3.4 Research and organization content

Research and EduNivora content are route-local. They need explicit source ownership and attribution mapping before any CMS modeling. Organization claims must not imply legal status, membership counts, funding, or institutional endorsement unless the owner supplies evidence.

## 4. Canonical content contract requirements

Any future structured content record must support:

- Immutable internal ID, independent of title and route slug.
- Stable public slug and explicit locale handling.
- Typed content family and schema version.
- Publication lifecycle: `draft`, `review`, `published`, `archived`.
- Visibility: `public` or `internal`; public renderers must exclude internal data by default.
- Explicit Arabic and English fields for required public content; no silent cross-language fallback.
- Claim provenance: owner-provided, issuer-verified, repository-derived, institution-published, or editorial.
- Claim evidence URL or evidence reference where appropriate.
- Issuer/organization identity, date and verification link for credentials.
- Project ownership/contribution, current stage and repository link where available.
- Media metadata: alt text by locale, source, attribution/license, visibility and checksum.
- Updated timestamp and revision metadata.
- Validation before content can be rendered into page metadata, JSON-LD, sitemap or `llms.txt`.

## 5. Claim-level provenance rules

| Claim type | Preferred source | Minimum publishing rule |
|---|---|---|
| Academic program / level | Owner-approved academic record or institution source | State only the verified program and current level |
| Credential / issuer / date | Issuer platform or certificate document | Preserve exact issuer, award name, date and verification URL |
| Project ownership / contribution | Owner statement plus repository or project evidence where available | Describe actual contribution without implying unperformed testing or production deployment |
| Project stage | Current project record and owner confirmation | Use clear lifecycle terms; do not infer completion from a repository existing |
| Skills / proficiency | Owner-reviewed skills inventory and demonstrated evidence where claimed | Do not convert tool exposure into expert-level claims |
| Organization role / ownership | Owner-approved organizational statement | Do not invent legal status, registration, scale or metrics |
| Research output | Published paper, repository, or owner-approved research record | Distinguish idea, active research, draft and published work |
| Deployment / security validation | Current deployment evidence or dated test report | Separate code-inspected, CI-verified, Preview-verified, production-verified and independently assessed |

## 6. Localization invariants

- Arabic and English pages represent the same underlying entity and stable slug.
- Translation differences may be editorial, but factual values must remain equivalent.
- Required titles, summaries, issuer names, dates, status and accessibility labels must be present for each published locale.
- Canonical, hreflang and sitemap entries must point to the matching locale route.
- Locale-specific copy must not silently change ownership, maturity, role, issuer or evidence claims.
- The default locale remains Arabic according to the current site contract.

## 7. Discovery gaps before Stage 1 content refactoring

1. Complete full-repository import/reference scan for both lab files and all duplicated content.
2. Inspect both Skills explorer implementations and compare against CV skills.
3. Build a claim-level provenance ledger for home, About, CV, research, projects, credentials and EduNivora.
4. Verify current record counts from the actual canonical sources; do not hardcode counts from prior drafts.
5. Inventory project and credential media, source repository, alt text, attribution and public/internal classification.
6. Confirm whether English presentation overrides are intentionally editorial or should be derived from shared records.
7. Review the Arabic/English route parity for every published detail slug.
8. Obtain owner review for factual content and sensitive/confidential boundaries before modifying copy.

## 8. Relationship to the CMS portability contract

This inventory is a prerequisite to finalizing the proposed `CMS-MIGRATION-LOCK-IN-EXIT-CONTRACT.md`. The CMS adapter must not be designed around a guessed schema while current source duplication and route-local content remain unresolved.

No provider, database, schema, CMS screen, admin workflow or migration should be selected or implemented during this public-site Stage 0 task.

## 9. Change impact and rollback

Documentation-only:
- No application code or public content changed.
- No dependencies, workflows, Vercel configuration, environment variables, DNS, database or production behavior changed.
- Rollback: revert this document-only commit/PR.

## 10. Status

**S0-04: Initial source map drafted.** The active projects, credentials and labs source files are identified. Legacy labs and skills duplication require deeper import/content comparison. Research, organization, profile and home content still require claim-level provenance mapping. This task remains in progress until those gaps are resolved and the owner approves the canonical source map.


## 11. Current source-map reconciliation — 2026-12-24

This dated reconciliation supersedes the initial source observations and discovery-gap wording above where they conflict. It is based on the current integration-branch imports and source files, not on the older baseline snapshot.

| Family | Current source and observed state | Remaining source-of-truth work |
|---|---|---|
| Projects | `data/projects.ts` holds nine stable project records. Arabic detail copy remains in `app/projects/[slug]/page.tsx`; English detail copy remains in `app/projects/[slug]/ProjectDetailEnglish.tsx`. CV selection and CV-specific role copy remain in `app/cv/page.tsx`. | Claim-level evidence and owner review for route-local descriptions; decide whether CV role copy remains a curated view or becomes a separate presentation contract. |
| Credentials | `data/credentials.ts` is the typed bilingual source for 17 current records (9 professional badges and 8 workshop records). It feeds the credentials experience and structured data; CV derives its professional badge subset from it. | Maintain verification URLs, document links, issuer attribution, asset checksums and locale completeness. |
| Skills | `data/skills-directory.ts` is the active bilingual Skills explorer source: 44 entries per locale across seven matching domains. | Keep the CV's three curated skill groups distinct. `data/skills.ts` is legacy and is not the active Skills page source. |
| Labs | `data/labs-directory.ts` is the active base/Arabic source; `data/labs-directory.en.ts` contains English labels and detailed locale content. The active route imports the former and both locale explorers consume the appropriate data. There are 17 current lab IDs. | Preserve stable IDs and compare all bilingual safety, workflow and output fields during any future extraction. `data/labs.ts` remains a five-record legacy source with no code import consumer found in the repository-wide source scan; preserve pending owner disposition. |
| Research | `data/research-proposals.ts` exports `researchPrograms` and `researchProgramsEnglish`, with 13 paired proposal IDs consumed by the locale-specific research views and localized structured data. | Continue to distinguish proposals from published research; attach references/results only when real evidence exists. |
| EduNivora | Bilingual organization profile remains in `app/organizations/edunivora/page.tsx`, with route-local presentation and repository visibility handling. | Owner-review organizational wording, roles, product descriptions, repository visibility and all quantitative/legal claims before extracting records. |
| Profile, Home and CV | Narrative and identity facts remain distributed across About, Home and CV components. CV has three curated inline skill groups, four selected project slugs, and CV-specific role summaries. | Complete claim-level provenance and distinguish shared identity facts from intentionally curated page narratives. |

### 11.1 Confirmed legacy-source distinction

- `data/skills.ts` is not the active Skills explorer source; the current explorer imports `data/skills-directory.ts`. The CV currently owns a separate curated skill summary in `app/cv/page.tsx`.
- `data/labs.ts` is not imported by the active Labs route; `app/labs/page.tsx` imports `data/labs-directory.ts`.
- The repository-wide source import scan is complete for the current integration tree and found no code imports of either legacy module. Both files remain untouched pending owner disposition and review of unique historical content.

### 11.2 Current readiness assessment

**Completed at source level:** active source files and primary consumers identified for projects, credentials, skills, labs and research; bilingual skill and research data centralized; English lab locale data separated; CV credentials now derive from the credential source.

**Still incomplete:** project detail copy remains split by locale; organization/profile/home/CV content is still route-local; claim-level provenance is not complete; media attribution/licensing and visibility inventory is not complete; owner approval of factual records is pending.

This reconciliation does not authorize database schema creation, CMS implementation, source deletion, or migration. The conceptual target model is recorded separately in `CMS-CONTENT-MODEL-AND-MIGRATION-MAP.md` as a draft.

## 12. Provenance and attribution ledger — 2026-12-24

- Added `docs/dipep/PROVENANCE-AND-ATTRIBUTION-LEDGER.md` as the initial S1.3 source-mapped ledger.
- The ledger distinguishes owner-provided, repository-observed, issuer-verifiable, public-profile-linked, source-described, pending-owner-review, and restricted claims.
- It maps current public content families to their canonical source files and records disclosure boundaries for projects, credentials, skills, labs, research proposals, EduNivora, contact processing, and media.
- It explicitly distinguishes repository presence from implementation, live demonstration, validation, maturity, and production readiness.
- The current nine-project catalogue and unresolved three-record gap against the 12-project target are retained; no substitute projects are invented.
- Status: source-mapped draft only. Owner review, project-by-project evidence attachment, issuer verification, and disclosure decisions remain open.

## 13. Repository-wide legacy reference scan and CV crosswalk — 2026-12-25

### Scan scope and result

- Inspected the recursive integration-branch tree: 188 tracked tree entries, including 69 TypeScript/JavaScript source files and the remaining text/configuration/documentation files.
- Searched source files for static imports, dynamic imports and CommonJS require paths referring to the legacy Skills/Labs modules, then checked source/configuration/documentation text for path references.
- **No code import consumer was found** for `data/skills.ts` or `data/labs.ts` in the scanned integration tree.
- Confirmed active imports: both Skills explorers consume `data/skills-directory.ts`; Labs route consumes `data/labs-directory.ts`; both lab explorers use its `LabRecord` type; the English explorer additionally consumes `data/labs-directory.en.ts`.
- The CV's skill groups are inline in `app/cv/page.tsx`; they do not import `data/skills.ts`.
- This is a source-tree import/reference finding, not proof against every possible external generator, untracked local file, runtime string construction, or future consumer. Do not delete either legacy module without owner disposition.

### Skills source comparison

| Source | Observed structure | Count | Result |
|---|---|---:|---|
| `data/skills-directory.ts` Arabic | Seven domain IDs | 44 entries | Active directory locale |
| `data/skills-directory.ts` English | Same seven domain IDs | 44 entries | Active directory locale; count parity confirmed |
| `app/cv/page.tsx` | Three curated groups: security, software, systems | 32 entries | Separate editorial CV selection; not intended to mirror all directory entries |
| `data/skills.ts` | Four legacy flat groups | 81 entries | No code import consumer found; preserve until owner decides disposition |

The legacy catalogue has 18 exact-name overlaps with the current English directory and 63 labels not matching it exactly. This is a literal comparison only; it does not prove that every unmatched label is a unique capability or that similarly named entries are equivalent. No automatic merge or deletion is authorized.

### CV-to-directory crosswalk

The 32 CV entries comprise 24 exact-name matches and eight non-identical labels requiring editorial confirmation. Candidate relationships below are suggestions for owner review, not approved equivalences:

| CV label | Possible directory label | Review note |
|---|---|---|
| Digital Forensics Fundamentals | DFIR | Broader/narrower wording may differ |
| Malware Analysis (Developing) | Malware Analysis | Preserve CV's developing qualifier; directory uses its own localized level vocabulary |
| Open-source Code Review | Open-source Repository Review | Similar intent; confirm scope wording |
| Dart | Dart & Flutter | CV splits the combined directory label |
| Flutter | Dart & Flutter | CV splits the combined directory label |
| HTML5 | HTML5 & CSS3 | CV splits the combined directory label |
| CSS3 | HTML5 & CSS3 | CV splits the combined directory label |
| Cloud Computing Fundamentals | Cloud Computing | CV includes a fundamentals qualifier |

Do not rewrite the CV, directory names, groupings or proficiency labels as part of this crosswalk. Owner approval is required before any editorial alignment.

### Legacy labs comparison

- `data/labs.ts` contains five compact records with fields `name`, `goal`, `environment`, `status` and `report`.
- The active `data/labs-directory.ts` contains 17 stable IDs and a richer `LabRecord` shape, including category, summary, tools, objectives, workflow, safety and outputs; English locale labels/details are maintained in `data/labs-directory.en.ts`.
- Some legacy topics appear conceptually related to active entries (web application security, network traffic analysis, wireless security and malware analysis); Active Directory Security has no clearly identical dedicated active record. These are candidate comparisons only, not proven record equivalences.
- No lab record was migrated, merged, renamed or deleted. Preserve the five legacy records until the owner decides whether their content should be archived, selectively incorporated, or retained as historical source material.

### Unit closure

**Legacy reference scan:** source-inspected and complete for the current tracked integration tree. **CV crosswalk:** source-inspected and drafted; owner review remains open. **Legacy disposition:** not approved. No application source, public content, runtime behavior, tests, build, CI, Preview, production branch or deployment was changed.


## 14. Owner attribution and media inventory update — 2026-12-25

- The provenance ledger now explicitly protects owner-provided authorship and contribution attribution. Pending owner review is a workflow state for concrete editorial/disclosure/date/status/release decisions, not doubt about identity, authorship, or credibility.
- Added `docs/dipep/PUBLIC-MEDIA-ASSET-INVENTORY.md`, based on the tracked integration tree. It records 29 unique media assets across identity, project photography/artwork, professional credential previews and SHIRAA workshop certificates.
- Eight `shiraa-upload/` paths are exact repository duplicates of public workshop assets by Git blob ID and size; they remain untouched and are classified as repository-only staging copies, not additional public assets.
- The existing Unsplash source note is retained. The inventory distinguishes editorial/illustrative photos from product screenshots.
- Git blob IDs and file sizes are recorded as repository metadata; raw SHA-256 checksums, full rights metadata, credential preview-to-slug mapping and bilingual rendered alt-text mapping remain open.
- No content, claim, project status, media file, application source or production setting was changed. No asset deletion, replacement or migration is authorized by this inventory.
