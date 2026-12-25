# Public website source closure register — 2026-12-24

Working register, not stage approval. Evidence is source inspection unless stated otherwise. No runtime verification is implied. See PUBLIC-WEBSITE-ENGINEERING-EXCELLENCE-PLAN.md and STAGE-0-1-EXECUTION-BACKLOG.md for requirements.

| Gate | Source evidence | Remaining before closure |
|---|---|---|
| S0-01 | PUBLIC-ROUTE-COMPONENT-DATA-DEPENDENCY-MAP.md | Reconcile latest routes and validate behavior at Stage 3 |
| S0-02 | PUBLIC-QUALITY-BASELINE-AND-RISK-REGISTER.md | Repeat controlled measurements; reconcile deployment and environment inventory |
| S0-03 | PUBLIC-SECURITY-PRIVACY-CONTROL-MATRIX.md | Operational verification and owner decisions; no security sign-off |
| S0-04 | PUBLIC-CONTENT-SOURCE-OF-TRUTH-INVENTORY.md | Reconcile content inventory with the current nine-project scope |
| S0-05 | CMS-MIGRATION-LOCK-IN-EXIT-CONTRACT.md and CMS-CONTENT-MODEL-AND-MIGRATION-MAP.md | Draft only; owner review before future CMS work |
| S0-06 | Existing workflows and risk register | Node parity, integration branch validation policy and reproducibility; CI paused |
| S1-01 | Shared shell and locale source | Confirm route switching, keyboard and responsive behavior in Stage 3 |
| S1-02 | Content inventory and shared directories | Confirm project descriptions and remaining distributed content |
| S1-03 | PROVENANCE-AND-ATTRIBUTION-LEDGER.md | Owner review of claims, rights and unresolved evidence |
| S1-04 | Shared site origin, metadata and discovery routes | Verify rendered metadata, sitemap and locale parity |
| S1-05 | CMS contract and architecture documentation | Reconcile any remaining decisions; no CMS implementation |
| Stage 2 | Project, credential and skills directory source refinements; media and accessibility review | Complete content and visual review, privacy decisions, responsive and accessibility verification |
| Stage 3 | Integration manifest and risk register | Tests, build, preview, performance, OAuth/contact verification, release and rollback approval |

## Execution rules

- Parallel source work is permitted only with explicit file ownership and dependency checks. Close stage gates sequentially; no automatic promotion based on commits.
- Public website first; Admin/CMS/database implementation remains out of scope until public-site approval.
- No tests, build, CI, Preview or production release during the current pause. Automatic provider activity is not evidence of verification.
- Current execution scope is the nine projects in the site data. The earlier target of twelve is historical; do not restore removed projects or invent entries to meet it.
- Before release reconcile integration/production divergence, external service configuration and runtime versions. Do not merge blindly.
- Mark each item source-inspected, runtime-verified or owner-approved separately. This register does not assert completion.

## Source reconciliation — home credential count

Both home locales now derive the professional credential count from `professionalCredentials` instead of a hardcoded 09. Workshop records are excluded, consistent with the professional badge label. Source re-read only; rendering and integration remain unverified.

Commits: `3c6b71eb20a1466406cf392a01d9ad5f7ccd76ed`, `e8bd677f27e0b86a860e01acd3f83296b8e1540b`.

## Project detail source pass

Arabic and English detail pages now omit the architecture panel when no architecture entries are supplied (notably the private AEGIS-TITAN profile). The role section heading now matches its content. Source re-read only; no runtime checks. Commits: `3d483d59935de3651dac7be33f3818318bed64de`, `19cc002f16d3c58d57b7f2aea4b3ae2c67cb1002`. Project count follows the current nine-project scope; no additional projects are required.

Arabic project detail eyebrow and visual index localized to Arabic; source re-read only. Commit `2d0a3e9144a547363f5964a218d2c698309450e3`. No runtime validation.

## Project directory sorting semantics

Arabic and English project directories now label the default lifecycle ordering as **work stage / project stage**, rather than project readiness. The internal sort state uses `stage` and follows the existing `projectLifecycle` ordering; project descriptions, status wording, records and stage assignments were not changed. Source re-read only; no build, tests, browser, Preview or production verification was run.

Commits: Arabic `abf64faaaaa77f3812f11e3d7e1cbd70faeac0f7`; English `a599cb7d783f558e8d994bb18d314f837de72b0e`.

## Project directory search coverage

Arabic and English project search now includes the category label and the localized lifecycle label already displayed in each project row. The same fields are included when matching the featured AEGIS-TITAN entry. This makes visible project metadata discoverable through the existing search without changing project records, descriptions, lifecycle assignments or presentation copy. Source re-read only; no runtime checks were run.

Commits: Arabic `1ac6d35fc9e472d17227ddf48f98cc1edf1513d4`; English `7a0310ae4abb19545b6575fb220fec77b1768133`.

## Skills directory search interaction parity

The Arabic skills directory now automatically expands the matching domain panels while a non-empty search query is active, matching the existing English interaction. Clearing the query leaves the current expanded-panel state intact; skill records, counts, labels, proficiency classifications and domain filters are unchanged. Source re-read only; no build, tests, browser, Preview or production verification was run.

Commit: `ffd05428df59bfbaabf8051403c692ccc57f1af5`.

## Credential directory search coverage and shared matching

Credential search now indexes competency titles and descriptions in both Arabic and English, in addition to the existing credential metadata and skills. The directory results and category-filter counts now use one shared matching function, preventing their searchable fields from drifting apart. Credential records, issuer details, dates, categories, verification URLs, and displayed copy were not changed. Source re-read only; no build, tests, browser, Preview or production verification was run.

Commit: `b2cbeded6a9d735947bf1c22f178e1a1a05cdaca`.

## Machine-discovery profile coverage

The `llms.txt` route now imports the canonical `projects` and `allCredentials` collections and emits a bilingual URL pair for every individual public project and credential profile. The lists are generated from the same slugs used by the detail routes and sitemap, avoiding a separately maintained manual inventory. Existing section links, discovery endpoints, and disclosure guidance remain intact. The current project collection remains the approved nine records; no records or content were added or removed. Source re-read only; no build, tests, browser, Preview or production verification was run.

Implementation commits: `77951d32652643cc219d5ff23eaf45dc2eec3fb0`, `5a4e6d278d51a05f2a3b9b9e0ecf0787f2eea478`.

## AEGIS-TITAN public structured data

The bilingual AEGIS-TITAN public profile now emits a CreativeWork JSON-LD record using the same single locale-specific description value as its visible hero. The record uses the public project name, locale-specific public description, canonical project URL, and author identity; it intentionally includes no repository URL, technology stack, internal component names, or private implementation details. Arabic and English profile copy remain unchanged. Source re-read only; no build, tests, browser, Preview or production verification was run.

Implementation commits: `3f848127bca9f26adc6e027c7afa77043a29e642`, `dcc9a896e3782306b2160bf917adea6e4fc70f39`.

## Credential detail metadata source alignment

The Arabic metadata description for the Python Essentials 1 detail route now uses the same `summaryAr` field as the rendered detail header and the canonical bilingual credential record. This removes a route-local duplicate description that could drift from the visible credential content. English metadata behavior, titles, canonical/alternate URLs, Open Graph/Twitter fields, credential records and certificate content remain unchanged. Source re-read only; no build, tests, browser, Preview or production verification was run.

Commit: `0c416f0cc806f6204d1a5505b385b023bd2ced59`.


## Localized Open Graph metadata consistency

Centralized the shared Open Graph locale and site identity in `localizedOpenGraph`, then applied it to the public route metadata for About, CV, Skills, Research, Contact, Labs, Projects, Credentials, EduNivora, project details, and credential details. This preserves the page-specific titles, descriptions, URLs, images, canonical URLs, and language alternates while ensuring page-level Open Graph objects retain the correct locale (`ar_YE` / `en_US`) and site name (`ARFAT ALKAMLI`). The root layout metadata remains the fallback for the site shell. Source re-read only; no build, tests, browser, Preview, or production verification was run.

Implementation commits: `21e5f9cb46c22ac79f5def7fdc1d23a04c5400ac`, `b9345238c98b6b835160c2328dabda9699da829d`, `129466aa3f44bcdefde4d262d30666e2bbe14022`, `c36d4803877fb8365ace8e3e4c55d244aeb456ad`, `ccb2f5e30db096d4b739a10ed7e36854324cb0c1`, `b744b8e05f40f40857d1e3492f49861457c840d6`, `5df998c3489cdb7ad6591319aa9c8b08d9491d59`, `518f773af98d548cd57d159f1e5e63a7a082e8ac`, `5015f04e2ff5e89672f2dc09fd90e299e9a139d5`, `66d131546fd67316a96b459860b5b267de66eab8`, `114b098597a581efec5436a4ee8238679e3a66d2`, `02de1594fdbcc9522f9f2cb98ae38607bce304fa`.


## Locale routing, canonical alternates, and discovery parity review

Reviewed the locale rewrite flow in `middleware.ts`, shared metadata alternates in `lib/seo.ts`, root metadata in `app/layout.tsx`, route-level metadata for all listed public sections and detail routes, the generated `app/sitemap.ts`, `app/robots.ts`, and the bilingual `app/llms.txt/route.ts`. Source inspection shows that explicit `/ar` and `/en` paths are internally rewritten to the shared route tree while setting the locale cookie; metadata generation reads that cookie. The shared alternate helper emits a locale-specific canonical, both language alternates, and Arabic `x-default`. The sitemap uses the same public route families and emits matching absolute alternate pairs for static pages, all project slugs, and all credential slugs. Robots points to the same centralized `siteUrl` sitemap endpoint. No routing or sitemap rewrite was needed in this pass.

Removed a stale, component-level `metadata` export and its now-unused Next metadata type import from `app/research/ResearchPageEnglish.tsx`. The actual route metadata is generated centrally by `app/research/page.tsx` for both locales; keeping a second English-only metadata object inside the presentation component could mislead future maintenance and drift from the route's canonical/hreflang source. Research page content and structured data were not changed.

Implementation commit: `66e934327ff8a7a55742927e429f5e34d0c91206`. Source re-read only; no build, tests, browser, Preview, or production verification was run. Runtime locale switching, rendered metadata, sitemap response, and crawler behavior remain for the paused Stage 3 verification gate.


## Locale-preserving project navigation review

Reviewed the shared site header and footer, middleware locale rewriting, project detail return links, credential detail breadcrumbs/previous-next navigation, and locale-aware internal links in the inspected home/about surfaces. The shared navigation consistently prefixes internal destinations with the active locale; the language switcher preserves the current route path; project and credential detail return paths use locale-specific destinations. One inconsistency was corrected in the AcademicOS showcase: its Arabic return link now targets `/ar/projects` rather than the locale-less `/projects`, keeping the explicit locale prefix consistent with the English route and other project detail pages. No project descriptions, records, or presentation content were changed.

Source re-read only; no build, tests, browser, Preview, CI or production verification was run. Middleware cookie fallback remains available for locale-less legacy/internal paths, but the reviewed explicit navigation now preserves the locale prefix.

Commit: `28be0746e097b8e43d0f34048f57bc1fc87b2f81`.


## Cross-section internal-link and locale parity review

Reviewed the Arabic and English skills directories and their evidence-link maps, the projects directory route and both locale-specific project explorers, the research route and English research component, the credentials route, shared credentials center, and credential directory. The inspected cross-section links resolve through the active `locale` prefix for project profiles, credentials, research, and labs; the skill evidence maps use matching project slugs across both locales. The referenced project slugs are present in the current canonical project collection, and the credential directory builds detail links from each canonical credential slug. The research page's ORCID destination remains an explicit external HTTPS link with a new-tab relationship and `noopener noreferrer`.

No confirmed cross-section path or locale-prefix defect was found in this source pass, so no application source was changed. Source inspection only; no build, tests, browser, Preview, CI, or production verification was run. This does not close the broader navigation, accessibility, responsive, or Stage 3 runtime gates.


## Skills directory reset interaction parity

Corrected the Arabic and English skills-directory toolbar reset action. The “show all skills” control now appears when either a search query is active or a domain filter is selected, and its action clears both the query and active domain filter. This makes the control's behavior match its label and restores the full directory in one action. No skill records, domain definitions, practice levels, evidence links, or visual styling were changed.

Implementation commits:
- Arabic: `44457ea5fd0ed94cf3bbae2f1e51402db57ea3bb`
- English: `0921e26a905327b943e6e5dd5c7bcdc746dd798e`

Both updated source files were fetched again and the combined reset condition and state updates were confirmed in the returned source. Source re-read only; no build, tests, browser, Preview, CI, or production verification was run.


### Project directory empty-state reset

Reviewed Arabic and English project search, category filters, sorting, featured inclusion and empty states. Added a direct reset button to both empty states, clearing query, category and sort to their defaults. Existing project content and featured presentation are unchanged. Source reread confirmed the changes; no build, tests, browser, preview, CI or production actions were performed.

- Arabic: `edd00e7dfcf842e12702f805c24f2237f26136ed`
- English: `1fb302d252c37230ae1cf37362f79aa56e367b43`


### Credential directory search and interaction parity

Reviewed the shared bilingual directory: search, category counts, live result count, empty-state reset, and locale-specific detail links. Added Arabic and English category labels to the shared search matcher so category-name queries work in both languages. Existing query-aware counts and empty-state reset remain unchanged. Source review only; no build, tests, browser, preview, CI or production actions.

Implementation: `76858561a8b1e0c1228b967e3dd47dc8eb060ecc`.


### Credential detail journey — source review

Reviewed detail route, center, metadata and canonical credential data structure. Detail navigation uses locale-prefixed center and adjacent records; metadata and page use localized record fields. Document and verification actions are conditional on available fields (badge action uses verifyUrl). Localized the detail category kicker for Arabic; English remains unchanged. No credential records or documents changed. Runtime navigation, external destinations, responsive layout and keyboard behavior remain unverified. Source reread only; no build, tests, browser, preview, CI or production actions.

Implementation: `e7fa22b017026bf9848bf1705319e52ca062ff7d`.


### Credential responsive styling — source review

Reviewed credential center and detail CSS, including narrow-screen grid changes, document image sizing, focus styles and RTL/LTR layout properties. Added a hover:none rule to keep the full-size document action visible on touch devices. Existing image sizing and desktop hover/focus behavior retained. Source reread only; no browser, build, tests, preview, CI or production actions. Actual visual layout and keyboard/touch behavior remain pending operational verification.

Implementation: `ebc3639cfe530ac58141971a9765cfc85ecb5682`.

### Directory keyboard focus — source review
- Reviewed project, skills and credential directory controls in Arabic and English. Skills search suppresses the input outline; accordion container clips external outlines. Added focus-within search ring and inset toggle focus, plus focus styling for related actions in `app/globals.css`.
- Source commit: `9b67bd22778e8b6915354b12072cffecd48c8d92`. Source reread confirmed. No browser, build or automated tests run; visual and keyboard verification remains for the validation phase. Production unchanged.

### Labs directory keyboard focus — source review
- Reviewed Arabic and English lab directory controls and shared theme. Added visible search focus-within, lab card focus-visible outline and inset category button focus to avoid clipping in the scrollable category strip.
- Implementation: `4c96dbe9db31d3d1954b40beff1c6b74562380fd`. Source reread confirmed. No browser, build, tests, preview, CI or production actions; actual keyboard and visual validation remains pending.

### Profile tabs accessibility parity — source review
- Both locales implement arrow, Home and End navigation with RTL-aware direction. English now renders stable panel IDs for all tabs, hiding inactive panels and allowing focus on the active panel, matching Arabic. Added explicit visible focus for tabs and panels.
- Commits: 3eab6edcc28449f20f25da8f484fd169b8b8bfeb, 4806f64cf5030558fb66ac7e85b5ef5e059c0b86. Source reread confirmed. No browser, build, tests, preview, CI or production actions; runtime validation remains pending.

### Contact page and form — source review
- Compared Arabic and English contact channels, hero actions, message anchor, form topic controls, labels, session state, and feedback. Both locales use the shared form and matching channel destinations. No confirmed source defect requiring a change in this pass. No application files changed.
- Runtime form delivery, Google sign-in, external destinations, keyboard and responsive behavior remain pending the verification gate. No build, tests, browser, preview, CI or production actions were performed.

### Homepage bilingual navigation and visual parity — source review
- Compared hero, professional snapshot, disciplines, featured project, contact links and locale-prefixed routes in both homepages. English discipline cards now use the same distinct icons as Arabic (research, networks, software). No content, project records or production changes.
- Implementation: `9c1f6200c605370b07b9c5eebe7cc2438131feec`; source reread confirmed icon component rendering. Homepage CSS includes focus-visible rules for hero actions, discipline and proof cards, and reduced-motion handling. Runtime visual, keyboard, responsive and integration verification remains pending. No build, tests, browser, preview or CI actions.

### Shared navigation and footer — source review
- Reviewed root layout, header, footer and language styles. Header uses locale-prefixed links and current-page markers; language links retain the path. Added explicit focus-visible styling for shared header/footer links, inset nav focus to reduce clipping, and reduced-motion handling for language/footer transitions. No route or content changes.
- Source commit: 973aad91819f8f6adad4d2b0599c09f6c00fed8b. Source reread confirmed. Keyboard, mobile scrolling, locale switching and visual contrast remain pending runtime validation; no build, tests, browser, preview, CI or production actions.

### 2026-12-25 — plan reconciliation (not stage approval)
- Compared the engineering excellence plan, Stage 0/1 backlog and this register. Recent source passes cover shared shell, home, contact, profile tabs and directory interactions; these are not runtime acceptance.
- Remaining Stage 0/1 gates: reconcile current route/dependency and content inventories, owner provenance and privacy decisions, CMS exit contract review, CI/reproducibility policy and baseline evidence. Preserve nine-project scope.
- Stage 2/3: finish any outstanding content/media and visual review; when validation is authorized, verify bilingual routes, responsive layouts, keyboard/assistive technology, metadata/discovery, performance, contact flow and integration. Record actual results and owner approval separately.
- No application changes, tests, build, browser, CI, preview, deployment or production changes in this reconciliation. Admin/CMS/database implementation remains out of scope.

### 2026-12-25 — content source reconciliation
- Confirmed current project data has nine lifecycle entries; preserve current scope. Both skills explorers import `data/skills-directory.ts`; `data/skills.ts` is a separate CV skill-group source. Labs route uses `data/labs-directory.ts`; `data/labs.ts` retains five legacy records. Do not delete or unify without full reference and content comparison.
- The original source inventory is a baseline, not proof of complete current claim-level provenance. Remaining: full reference scan for legacy labs, CV vs directory skill parity, owner review of claims and media attribution, and runtime validation. No content, application or production changes; no build, tests, browser, preview or CI actions.


### 2026-12-25 — CV skills and legacy source follow-up
- Read app/cv/page.tsx: CV skillGroups are inline, not imported from data/skills.ts. Correct earlier assumption that the latter directly supplies the current CV. The interactive skills directory is a separate bilingual data source. Many labels overlap; grouping and naming differ. No automatic merge or content changes approved.
- Read app/labs/page.tsx and both lab explorers: current route imports data/labs-directory; explorers use its types, English also uses data/labs-directory.en. This does not establish that data/labs.ts has no other references. Preserve legacy files pending complete reference scan.
- Proposed follow-up: inventory all references to legacy sources; map CV-selected skills to directory labels without forcing identical presentation; review content with owner before changing claims. No application changes, build, tests, browser, preview, CI or production actions. Runtime acceptance and owner sign-off remain open.


### 2026-12-25 — active import confirmation
- Rechecked Skills explorers: both import data/skills-directory.ts. CV defines skillGroups inline in app/cv/page.tsx; older inventory claims of a direct CV import from data/skills.ts are stale.
- Labs page imports data/labs-directory.ts; both explorers import its types and English explorer imports data/labs-directory.en.ts. No direct imports of legacy files in these inspected paths. Repository-wide reference scan remains incomplete; retain both files pending full scan and owner decision.
- Recommended documentation correction: distinguish CV inline curated groups from bilingual directory data. No content changes, runtime validation or production actions.


## 2026-12-25 — source-work closure and next execution sequence

This entry closes only the source-review units explicitly evidenced below. It does not close Stage 0, Stage 1, Stage 2, or Stage 3, and it does not imply runtime verification or owner acceptance.

### Source-review units closed

| Unit | Closure level | Evidence / boundary |
|---|---|---|
| Shared shell, header/footer, locale-preserving navigation | Source-inspected | Source changes and rereads are recorded above; keyboard, touch, responsive and locale runtime behavior remain open. |
| Home bilingual structure and navigation | Source-inspected | Locale copy/layout comparison and icon parity change recorded above; no rendered visual acceptance. |
| Profile tabs | Source-inspected | AR/EN tab semantics, RTL-aware keyboard navigation and panel focus changes recorded above; browser and assistive-technology checks remain open. |
| Skills directory search/reset parity | Source-inspected | AR/EN search expansion and reset behavior recorded above; no runtime interaction verification. |
| Project directory search/empty-state reset/sort labels | Source-inspected | AR/EN matching and reset source changes recorded above; project facts and nine-record scope preserved. |
| Credential directory and detail journey | Source-inspected | Shared search matcher, category search, locale navigation and conditional actions recorded above; external destination and touch/keyboard runtime checks remain open. |
| Labs directory keyboard-focus styling | Source-inspected | AR/EN focus treatment recorded above; actual focus visibility and responsive behavior remain unverified. |
| Contact page/form source parity | Source-inspected | Locale channels, form labels/topics and feedback compared; OAuth and message delivery are not verified. |
| SEO locale metadata and machine discovery | Source-inspected | Canonical/alternate, localized OG, sitemap/robots/llms route-source alignment changes/reviews recorded above; rendered output and crawler behavior remain open. |
| Route/component/data maps and content inventory amendments | Documentation reconciled at source level | Current source corrections recorded in the route map and source inventory; repository-wide reference/provenance completeness is not established. |

### Open gates — do not close yet

- S0-01: route/component/data map still needs full current-route and dependency reconciliation plus Stage 3 behavior checks.
- S0-02: reproducible current baseline and controlled performance measurements remain outstanding.
- S0-03: security/privacy operational checks and owner decision on the public contact Google sign-in remain outstanding.
- S0-04 / S1-02: complete repository-wide reference scan; owner review of factual claims; CV skills-to-directory mapping; project detail provenance; media source/licence/alt/checksum/visibility inventory.
- S0-05: CMS content model and portability/exit contract remain drafts pending owner review; no CMS implementation.
- S0-06: workflow overlap, Node/runtime parity and reproducible dependency installation policy need current-branch verification and an approved backlog.
- S1-03: provenance ledger needs claim-level evidence attachment and owner review.
- S1-04: metadata, sitemap, JSON-LD and llms route need rendered-route validation.
- S1-05: record ADRs only for consequential architecture decisions; no speculative abstraction.
- Stage 2: complete content/media review and any remaining experience refinements after Stage 1 gate acceptance.
- Stage 3: build/typecheck/automated checks, browser and assistive-technology validation, responsive review, security checks, measured performance, Preview and integration/release/rollback evidence.

### Next execution sequence

1. Finish a repository-wide reference/import scan for data/skills.ts and data/labs.ts, including routes, components, tests, scripts, dynamic imports and tooling. Do not delete or merge either file during the scan.
2. Build a non-destructive crosswalk between the CV's three curated skill groups and the 44-entry bilingual Skills directory; record naming/grouping differences without changing owner claims.
3. Complete claim-level provenance and media inventory for projects, credentials, labs, research, EduNivora, Home, About and CV; collect owner decisions separately.
4. Reconcile the CMS model and exit contract against the final source map, marking decisions accepted only after owner review.
5. Once Stage 0/1 gates are accepted and the validation pause is lifted, execute the consolidated Stage 3 verification plan. Do not merge to portfolio or deploy without explicit approval.

Current overall state: substantial source-level implementation/review completed; Stage 0/1 gates remain open; runtime validation and owner acceptance remain pending. Production branch and deployment remain untouched.



### 2026-12-25 — legacy source reference scan and CV crosswalk

**Closed at source-inspection level:** recursively inspected the current integration tree (188 tracked entries, including 69 TypeScript/JavaScript source files). No code import consumer was found for `data/skills.ts` or `data/labs.ts`. Confirmed active imports: Skills explorers → `data/skills-directory.ts`; Labs route/explorers → `data/labs-directory.ts`; English Labs → `data/labs-directory.en.ts`. CV skill groups are inline in `app/cv/page.tsx`.

**Crosswalk evidence:** active Skills directory = 44 entries per locale across seven domains; CV = 32 entries in three curated groups (24 exact label matches, eight non-identical labels requiring owner/editorial review); legacy Skills = 81 entries across four groups (18 exact-name overlaps, 63 non-exact labels); active Labs = 17 stable IDs; legacy Labs = five compact records. Similar names were not treated as proof of equivalence.

**Documentation updated and source reread pending:** `PUBLIC-CONTENT-SOURCE-OF-TRUTH-INVENTORY.md`, `PUBLIC-ROUTE-COMPONENT-DATA-DEPENDENCY-MAP.md`, `CMS-CONTENT-MODEL-AND-MIGRATION-MAP.md`, `CMS-MIGRATION-LOCK-IN-EXIT-CONTRACT.md`, and `STAGE-0-1-EXECUTION-BACKLOG.md` now reflect the observed sources and counts. No application/content file was changed; no legacy record was deleted, merged, renamed or migrated. Build, tests, browser, CI, Preview and production were not run.

**Still open:** owner decision on eight CV label differences; disposition of the 81-entry legacy Skills catalogue and five legacy Labs records; claim-level provenance and media rights/visibility inventory. Stage 0 and Stage 1 remain open.

**Next unit:** claim-level provenance and media inventory across Projects, Credentials, Skills, Labs, Research, EduNivora, Home, About and CV. Documentation/source inspection only; no factual edits without owner approval.


### 2026-12-25 — owner attribution and public media inventory

**Source/documentation work recorded:**
- Clarified the provenance ledger so owner-provided authorship and contribution remain the attribution baseline. “Pending owner review” is reserved for concrete editorial/disclosure/date/status/release decisions and is not a statement of doubt about authorship or credibility.
- Created `PUBLIC-MEDIA-ASSET-INVENTORY.md` from the recursive tracked integration tree.
- Recorded 29 unique media assets: one site icon, two profile images, eight project-card editorial photos, one project artwork SVG, nine professional credential preview images, and eight SHIRAA workshop certificate images.
- Recorded eight `shiraa-upload/` staging copies as repository-only duplicates based on matching Git blob IDs and byte sizes; no copy was removed.
- Preserved the existing Unsplash source note and explicit distinction between illustrative photography and actual project screenshots.

**Still open:** exact mapping of nine credential preview images to credential slugs; AR/EN rendered alt-text and decorative-image mapping; source-page/creator/licence/permission details; raw SHA-256 checksums. Git blob IDs are repository object IDs, not raw-file SHA-256 checksums.

**Change boundary:** no application source, public copy, factual claims, lifecycle status, image, alt text, production branch, deployment, Admin/CMS or database resource was changed. Source/documentation inspection only; no build, tests, browser, CI, Preview, accessibility or production verification was run.

**Next unit:** credential-preview mapping and bilingual media-consumer/alt-text matrix. Keep all current assets and public content unchanged pending a specific owner-approved decision.

### 2026-12-25 — credential media mapping and bilingual alt-text source pass

Mapped the nine professional credential preview paths to their exact credential slugs using the canonical credential data. Inspected and recorded the source-level AR/EN alt strings for credential directory/detail views, SHIRAA workshop certificates, Home/About portraits and EduNivora co-founder portraits. Project-row photography is source-classified as decorative within an `aria-hidden` wrapper; project artwork is decorative background usage. The standalone `CertificatePreview` helper has an Arabic-only alt string and its active route usage remains to be confirmed.

Updated `PUBLIC-MEDIA-ASSET-INVENTORY.md`. No application source, public content, media, alt attribute or status changed. This is source inspection only; browser/accessibility output is not verified.

**Next unit:** media source/creator/licence/permission metadata and raw-file SHA-256 collection in a byte-capable environment.

### 2026-12-25 — project-by-project owner attribution map

Added a nine-project attribution map to `PROVENANCE-AND-ATTRIBUTION-LEDGER.md`, recording each current project, its stated individual contribution/owner attribution, lifecycle wording and repository/source pointer where available. Projects without a repository URL remain represented with their existing owner-supplied attribution. AEGIS-TITAN's public high-level attribution is preserved separately from restricted implementation detail.

No project content, lifecycle state, repository, asset or application source changed. Source/documentation inspection only.
