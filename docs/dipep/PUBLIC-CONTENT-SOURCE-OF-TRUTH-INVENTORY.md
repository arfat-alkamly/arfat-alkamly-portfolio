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
| Legacy / alternate labs | `data/labs.ts` | No active import found in the inspected route/components; code search finds the file itself and current labs route family | Five legacy-style records remain alongside the active directory. Treat as unused/legacy until full repository-wide reference scan and owner decision; do not merge or delete automatically. |
| Skills | `data/skills-directory.ts` (directory); inline groups in `app/cv/page.tsx` (CV) | Both Skills explorers; CV page | Separate presentation sources. `data/skills.ts` is a legacy candidate; do not remove without full reference scan. |
| Research | `app/research/page.tsx`, `app/research/ResearchPageEnglish.tsx` | Arabic/English research routes | Content is currently embedded in locale-specific page components; no dedicated shared research data module identified in the inspected route imports. |
| Organization — EduNivora | `app/organizations/edunivora/page.tsx` and route-local assets/styles | Arabic/English organization profile | Content appears route-local rather than backed by a shared organization record. Verify both locales and claims before extracting a data model. |
| Profile / About | `app/about/**`, home page components, CV page | About, home, CV | Content is distributed across route components and locale-specific presentation. A full claim-level source/provenance map remains needed. |
| Home page | `app/page.tsx`, `app/HomePageEnglish.tsx` | Arabic and English home routes | Locale-specific composition; English homepage also contains snapshot counts/claims and project-specific copy. Verify every numeric/factual claim against authoritative sources before changing. |

## 3. Important duplication and drift risks

### 3.1 Labs source ambiguity

Two files declare lab records:
- `data/labs-directory.ts` exports the richer `LabRecord` model and is imported by `app/labs/page.tsx`.
- `data/labs.ts` exports a smaller legacy `Lab` model and no active import was found in the inspected route/component set.

Required action before cleanup: run a full repository reference scan including dynamic imports, tests, scripts and build tooling. Then compare the five legacy records with active directory records and retain any unique owner-approved content. Do not delete or merge solely because one route does not import the file.

### 3.2 Skills page vs CV skills

The CV defines `skillGroups` inline in `app/cv/page.tsx`. Both Skills explorers import `data/skills-directory.ts`; the Skills route entry imports the explorers. `data/skills.ts` remains a legacy candidate pending full reference scan. This indicates separate content paths. Before unification:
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
| Labs | `data/labs-directory.ts` is the active base/Arabic source; `data/labs-directory.en.ts` contains English labels and detailed locale content. The active route imports the former and both locale explorers consume the appropriate data. There are 17 current lab IDs. | Preserve stable IDs and compare all bilingual safety, workflow and output fields during any future extraction. `data/labs.ts` remains legacy/unreferenced in inspected route imports; do not merge/delete by assumption. |
| Research | `data/research-proposals.ts` exports `researchPrograms` and `researchProgramsEnglish`, with 13 paired proposal IDs consumed by the locale-specific research views and localized structured data. | Continue to distinguish proposals from published research; attach references/results only when real evidence exists. |
| EduNivora | Bilingual organization profile remains in `app/organizations/edunivora/page.tsx`, with route-local presentation and repository visibility handling. | Owner-review organizational wording, roles, product descriptions, repository visibility and all quantitative/legal claims before extracting records. |
| Profile, Home and CV | Narrative and identity facts remain distributed across About, Home and CV components. CV has three curated inline skill groups, four selected project slugs, and CV-specific role summaries. | Complete claim-level provenance and distinguish shared identity facts from intentionally curated page narratives. |

### 11.1 Confirmed legacy-source distinction

- `data/skills.ts` is not the active Skills explorer source; the current explorer imports `data/skills-directory.ts`. The CV currently owns a separate curated skill summary in `app/cv/page.tsx`.
- `data/labs.ts` is not imported by the active Labs route; `app/labs/page.tsx` imports `data/labs-directory.ts`.
- Both legacy files remain untouched pending a complete reference scan and owner disposition.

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