# DIPEP — Public Media Asset Inventory

**Work package:** S2.9 preparation / S1.3 provenance support  
**Scope:** Current tracked integration branch only  
**Branch:** `integration/dipep-public-site-2026-12`  
**Tree commit inspected:** `910f9d7cf8f222341b7a502084045fd41e98c3cd`  
**Prepared:** 2026-12-25  
**Status:** Repository inventory completed; rendered-use, locale alt-text, raw SHA-256, and rights-owner decisions remain separate follow-up checks.

## 1. Purpose and owner-protection rule

This inventory records the media files that exist in the repository and the source notes currently attached to them. It is an asset-management record, not a challenge to the owner's authorship or the value of the projects.

- Do not remove, replace, downgrade, hide, or relabel an owner's project, certificate, profile image, or artwork based only on missing metadata in this inventory.
- The owner's stated authorship and contribution remain the default attribution for their personal work.
- “Needs mapping”, “not recorded”, and “pending decision” describe missing inventory metadata only. They do not mean that an asset or project is fake, unowned, or untrustworthy.
- No media, public page, alt text, caption, or content record was changed during this inventory pass.

## 2. Inventory method and integrity semantics

- Inspected the recursive tracked tree for image, vector, video, and document extensions.
- Captured exact repository paths, byte sizes, and Git blob object IDs from the tree.
- Git blob IDs are repository object identifiers; they are **not raw-file SHA-256 checksums**. Raw SHA-256 values have not been computed in this source-only pass and remain a distinct task.
- File existence and a source reference do not prove that an image is rendered, that a certificate is issuer-verified, or that a particular alt string is emitted in both locales.
- No browser, image-rendering, accessibility, or production verification is asserted.

## 3. Public assets — profile and identity

| Asset | Size (bytes) | Git blob ID | Current role / source note | Locale alt-text state |
|---|---:|---|---|---|
| `public/images/arfat-alkamali.jpg` | 7,172 | `ddfa1a0c0a6a707088feda2b93f00151a0d29333` | Owner profile image; exact photographer/original-source metadata not recorded in the inspected asset inventory | Per-locale rendered alt text not yet mapped |
| `public/images/mohammad-ghaleb-alaosimi.png` | 42,560 | `c1384393e940e4e6d55ec8ddd9f1ad70550ca4d0` | Profile image associated with the EduNivora co-founder profile; source/permission metadata not recorded here | Per-locale rendered alt text not yet mapped |
| `app/icon.svg` | 380 | `9d07a639394cdee76c4ddc0fb1eb6e4a2dec915b` | Site icon vector asset | Not applicable as decorative icon unless exposed with text alternative |

**Follow-up:** map each image to its actual consuming component, visible caption, Arabic/English alt value, source/creator, and permission or licence record. Preserve the current images while this mapping is completed.

## 4. Public project-card photography

The repository's `public/projects/photos/SOURCES.md` explicitly describes these eight JPEGs as genuine Unsplash editorial photographs selected to illustrate project subjects, not actual product-interface screenshots and not AI-generated artwork.

| Asset | Size (bytes) | Git blob ID | Recorded Unsplash photo ID | Presentation rule |
|---|---:|---|---|---|
| `public/projects/photos/cryptolab-pro.jpg` | 285,049 | `a9c13f790c41deb5ffab18bfa523434af0cab078` | `photo-1608452964553-9b4d97b2752f` | Editorial/illustrative project image; never describe as a product screenshot |
| `public/projects/photos/academic-os.jpg` | 321,355 | `5c431e44ec036504fc61c3a92647f248c01eee8a` | `photo-1456324504439-367cee3b3c32` | Editorial/illustrative project image; never describe as a product screenshot |
| `public/projects/photos/crypto-master-enterprise.jpg` | 169,128 | `33409c386a3565b7364092c95848640043c29b1b` | `photo-1518770660439-4636190af475` | Editorial/illustrative project image |
| `public/projects/photos/virtual-pentesting-lab.jpg` | 165,278 | `fc6f71aa523909985157443049678c7b15403f2f` | `photo-1519389950473-47ba0277781c` | Editorial/illustrative project image |
| `public/projects/photos/vulnerability-research-lab.jpg` | 209,418 | `e5989fe2343eb112119ad928c600b8a791add88c` | `photo-1550751827-4bd374c3f58b` | Editorial/illustrative project image |
| `public/projects/photos/network-security-projects.jpg` | 284,100 | `51a4ccdb01ed6231cbeeb28d8678d360fdb0391a` | `photo-1558494949-ef010cbdcc31` | Editorial/illustrative project image |
| `public/projects/photos/cybersecurity-portfolio.jpg` | 124,019 | `2b8d2f08b903a76c159c0e970bb6cefcee04ba1f` | `photo-1516321318423-f06f85e504b3` | Editorial/illustrative project image |
| `public/projects/photos/tourism-platform.jpg` | 246,450 | `ee6dab90f90143836303d9cdd78bf7455eb80d6d` | `photo-1488646953014-85cb44e25828` | Editorial/illustrative project image |

**Attribution note:** the source file records Unsplash image IDs and the Unsplash source. It does not itself record the individual photographer names, exact source-page URLs, retrieval dates, or a per-file licence snapshot. Retain the existing source note; add those fields when the source pages are checked. Do not relabel these assets as screenshots of the actual projects.

## 5. Public certificate media

### 5.1 Professional credential preview files

The following nine files are present under `public/certificates/previews/`. Their filenames are timestamp-like and do not encode the credential slug. A per-record image-to-credential mapping must be read from the credential data and rendered detail components; do not guess a mapping from filename order.

| Asset | Size (bytes) | Git blob ID | Credential mapping |
|---|---:|---|---|
| `Screenshot_٢٠٢٦١١٠٤-٠٢٤٤٣٢_(1).png` | 382,144 | `16052cf746c834c109e9aeed9effbe3291b4b51c` | To be mapped from canonical credential image field |
| `Screenshot_٢٠٢٦١١٠٤-٠٢٤٥١٤_(1).png` | 420,356 | `93e37232c19b6864df64fee74115d8bdc6b43ddb` | To be mapped from canonical credential image field |
| `Screenshot_٢٠٢٦١١٠٤-٠٢٤٥٢٦_(1).png` | 398,298 | `9c15348a5d9d1f04816df3ac1569f4dc20281ba7` | To be mapped from canonical credential image field |
| `Screenshot_٢٠٢٦١١٠٤-٠٢٤٦٣١_(1).png` | 397,211 | `b423cdd7f4bc3f46d7d71da53dea56ddc2b4f8f0` | To be mapped from canonical credential image field |
| `Screenshot_٢٠٢٦١١٠٤-٠٢٤٦٥٣_(1).png` | 429,982 | `ee3d1344ec38a91f320c890b7149e66adae052ef` | To be mapped from canonical credential image field |
| `Screenshot_٢٠٢٦١١٠٤-٠٢٤٧١٢_(1).png` | 350,900 | `efee66a1fa7bae6f8b31d88fa6e27a0f4f44ad7e` | To be mapped from canonical credential image field |
| `Screenshot_٢٠٢٦١١٠٤-٠٢٤٧٢٧_(1).png` | 408,575 | `aa74f87e944f2eb00374a63cbe3028a02553082a` | To be mapped from canonical credential image field |
| `Screenshot_٢٠٢٦١١٠٤-٠٢٤٧٤٦_(1).png` | 388,282 | `8133f72fae6bd124cea882a88e436d22863c86be` | To be mapped from canonical credential image field |
| `Screenshot_٢٠٢٦١١٠٤-٠٢٤٩٠٩_(1).png` | 355,271 | `7f3f5bf513b88e9ea7ba322f33a3e8569dbf03b3` | To be mapped from canonical credential image field |

The existing `public/certificates/previews/README.md` is a placement note only; it does not identify individual credential mappings or image-origin/licence metadata.

### 5.2 SHIRAA 2026 workshop certificates

The repository README identifies these eight assets as original certificate images served by the portfolio and referenced by the Arabic and English credentials gallery.

| Asset | Size (bytes) | Git blob ID | Record |
|---|---:|---|---|
| `public/certificates/shiraa-2026/workshop-01-ai-real-world-problems.png` | 276,612 | `8a22b82d63f8b20309e2d2e83d11974b55dd8430` | Workshop 01 — AI and real-world problems |
| `public/certificates/shiraa-2026/workshop-02-age-of-ai-agents.png` | 267,407 | `6c457fd8ae94800d11cffe39d11c10f3e6030198` | Workshop 02 — Age of AI Agents |
| `public/certificates/shiraa-2026/workshop-03-smart-automation-ai-agents.png` | 273,559 | `7ecd73c862788c531708006ffbe83c75c2ab4bd3` | Workshop 03 — Smart Automation and AI Agents |
| `public/certificates/shiraa-2026/workshop-04-risk-management.png` | 275,959 | `5d184442656f2471cbb891c031cf0f3232fd6d56` | Workshop 04 — Risk Management |
| `public/certificates/shiraa-2026/workshop-05-programming-languages.png` | 276,157 | `188b16e60a652a0c7526f622152cfa8aadbdba79` | Workshop 05 — Programming Languages |
| `public/certificates/shiraa-2026/workshop-06-vibe-coding.png` | 270,095 | `b7e701802262ef2db264f22c8318619ffb6f89ab` | Workshop 06 — Vibe Coding |
| `public/certificates/shiraa-2026/workshop-07-ai-cybersecurity.png` | 273,779 | `751125767ba8ba3ea827dcda9607ba652bbc6f9c` | Workshop 07 — AI and Cybersecurity |
| `public/certificates/shiraa-2026/workshop-08-sales-360.png` | 272,019 | `50f5ebf63e64d0bc5ed8531f97adc38bd03d6234` | Workshop 08 — Sales 360 |

The eight workshop files also exist under `shiraa-upload/` with different filenames but identical Git blob IDs and byte sizes. They are duplicate repository copies, not eight additional distinct certificate images. The `shiraa-upload/` paths are outside `public/`; this inventory does not treat them as public URLs.

## 6. Project artwork

| Asset | Size (bytes) | Git blob ID | Current source/usage note |
|---|---:|---|---|
| `public/projects/project-artwork.svg` | 7,517 | `b9f0462a373d9524f6bc534db36c644b753acbb5` | Vector project artwork. Creator/source and individual component usage still need mapping. Do not describe it as a product screenshot. |

## 7. Repository-only duplicate staging copies

These eight `shiraa-upload/` files are exact byte-identical Git-blob copies of the eight public SHIRAA certificate assets listed in §5.2. They are tracked repository paths but are outside `public/` and are not additional public media records.

| Staging copy | Matching public asset |
|---|---|
| `shiraa-upload/Screenshot_٢٠٢٦١١٢٨-٢٢٠٥١٦_(1).png` | `workshop-05-programming-languages.png` |
| `shiraa-upload/Screenshot_٢٠٢٦١١٢٨-٢٢٠٥٥٥_(1).png` | `workshop-04-risk-management.png` |
| `shiraa-upload/Screenshot_٢٠٢٦١١٢٨-٢٢٠٦٢٩_(1).png` | `workshop-03-smart-automation-ai-agents.png` |
| `shiraa-upload/Screenshot_٢٠٢٦١١٢٨-٢٢٠٦٤٤_(1).png` | `workshop-01-ai-real-world-problems.png` |
| `shiraa-upload/Screenshot_٢٠٢٦١١٢٨-٢٢٠٧٠٠_(1).png` | `workshop-02-age-of-ai-agents.png` |
| `shiraa-upload/Screenshot_٢٠٢٦١١٢٨-٢٢٠٧١٥_(1).png` | `workshop-06-vibe-coding.png` |
| `shiraa-upload/Screenshot_٢٠٢٦١١٢٨-٢٢٠٧٢٢_(1).png` | `workshop-07-ai-cybersecurity.png` |
| `shiraa-upload/Screenshot_٢٠٢٦١١٢٨-٢٢٠٧٣٦_(1).png` | `workshop-08-sales-360.png` |

No staging copy was deleted or moved.

## 8. Cross-cutting media metadata backlog

| Field | Current inventory result | Required next action |
|---|---|---|
| Exact repository path | Recorded for all 29 unique media assets | Preserve stable paths until consumer and URL impact is checked |
| Byte size | Recorded for all 29 unique media assets | Recalculate after any approved replacement |
| Git blob ID | Recorded for all 29 unique media assets | Use as repository object identity only |
| Raw SHA-256 | Not computed in this source-only pass | Compute from raw bytes before future asset replacement/transfer |
| Source/creator | Unsplash IDs documented for eight project photos; other asset origins vary or are not recorded | Record exact source page, creator, owner/issuer, and acquisition context |
| Licence/permission | Not fully recorded per asset | Record applicable licence/permission and any attribution obligations; do not infer from filename |
| Asset-to-record mapping | Project photos are named by project; workshop images are named by workshop; nine credential previews need explicit mapping | Map every media path to stable content slug/ID |
| Arabic alt text | Not comprehensively mapped from rendered consumers | Inspect actual AR component attributes and distinguish informative/decorative images |
| English alt text | Not comprehensively mapped from rendered consumers | Inspect actual EN component attributes and maintain semantic parity |
| Public/internal classification | Files under `public/` are public assets; `shiraa-upload/` is repository-only staging | Keep private/internal evidence outside public assets and public discovery |
| Rendering and accessibility | Not browser-verified | Verify image rendering, crop, contrast, accessible name, and locale output in the planned browser stage |

## 9. Next actions

1. Map the nine credential preview paths to exact credential slugs using the canonical credential records and detail/gallery consumers.
2. Inspect all image consumers in Arabic and English routes and record the actual alt text, captions, decorative status, and responsive behavior.
3. Record source-page URLs, creators, licence/permission, and acquisition details for the Unsplash images, profile photos, artwork, and certificate media where applicable.
4. Compute raw SHA-256 checksums from the exact files in a byte-capable environment; do not substitute Git blob IDs.
5. Keep all current assets in place until a separate owner-approved replacement or cleanup task proves that no public route depends on them.

**No application source, public content, media file, deployment, production branch, or CMS/database resource was changed by this inventory.**


## 10. Credential image mapping and bilingual alt-text source pass — 2026-12-25

The canonical `data/credentials.ts` image fields were compared with the actual files under `public/certificates/previews/`. All nine professional preview files are now mapped to their stable credential slugs; the mapping below is source-inspected, not a claim that the image pixels or issuer records were independently revalidated.

| Credential slug | Credential | Exact image path |
|---|---|---|
| `cybersecurity-defense-analyst-career-path` | Cybersecurity Defense Analyst Career Path | `/certificates/previews/Screenshot_٢٠٢٦١١٠٤-٠٢٤٦٥٣_(1).png` |
| `network-defense` | Network Defense | `/certificates/previews/Screenshot_٢٠٢٦١١٠٤-٠٢٤٤٣٢_(1).png` |
| `networking-basics` | Networking Basics | `/certificates/previews/Screenshot_٢٠٢٦١١٠٤-٠٢٤٧٤٦_(1).png` |
| `python-essentials-2` | Python Essentials 2 | `/certificates/previews/Screenshot_٢٠٢٦١١٠٤-٠٢٤٥٢٦_(1).png` |
| `python-essentials-1` | Python Essentials 1 | `/certificates/previews/Screenshot_٢٠٢٦١١٠٤-٠٢٤٥١٤_(1).png` |
| `introduction-to-modern-ai` | Introduction to Modern AI | `/certificates/previews/Screenshot_٢٠٢٦١١٠٤-٠٢٤٧٢٧_(1).png` |
| `endpoint-security` | Endpoint Security | `/certificates/previews/Screenshot_٢٠٢٦١١٠٤-٠٢٤٧١٢_(1).png` |
| `create-digital-content-communicate-collaborate-online` | Create Digital Content, Communicate and Collaborate Online | `/certificates/previews/Screenshot_٢٠٢٦١١٠٤-٠٢٤٦٣١_(1).png` |
| `introduction-to-cybersecurity` | Introduction to Cybersecurity | `/certificates/previews/Screenshot_٢٠٢٦١١٠٤-٠٢٤٩٠٩_(1).png` |

### 10.1 Observed bilingual image alternatives

The following values are present in the inspected source. They are recorded as implementation facts, not rewritten here.

| Surface / component | Arabic alternative | English alternative | Semantics |
|---|---|---|---|
| Credential directory (`components/CredentialsDirectory.tsx`) | `معاينة شهادة: {title}` | `Certificate preview: {title}` | Informative certificate preview |
| Credential detail (`app/credentials/[slug]/page.tsx`) | `صورة الشهادة الكاملة: {title}` | `Full certificate image for {title}` | Informative full certificate image |
| SHIRAA workshop gallery (`app/credentials/ShiraaWorkshops.tsx`) | `الشهادة الأصلية لورشة {title}` | `Original certificate for {title}` | Informative workshop certificate |
| Standalone preview helper (`app/credentials/CertificatePreview.tsx`) | `معاينة شهادة {title}` | N/A in this helper | Arabic-only helper source; current route usage still needs confirmation |
| Home portrait (`app/page.tsx`, `app/HomePageEnglish.tsx`) | `عرفات الكاملي` | `Arfat Alkamli` | Informative owner portrait |
| About portrait (`app/about/AboutTabs.tsx`, `app/about/AboutTabsEnglish.tsx`) | `عرفات الكاملي` | `Arfat Alkamli` | Informative owner portrait |
| EduNivora co-founder portraits (`app/organizations/edunivora/page.tsx`) | `الصورة الشخصية لعرفات الكاملي`; `الصورة الشخصية لمحمد غالب العصيمي` | `Portrait of Arfat Alkamali`; `Profile image of Mohammed Ghaleb Alaosimi` | Informative co-founder portraits |
| Project-card photography (`app/projects/ProjectsPageArabic.tsx`, `app/projects/ProjectsExplorerEnglish.tsx`) | `alt=""` | `alt=""` | Decorative within an `aria-hidden="true"` visual container |
| Project artwork (`project-artwork.svg` background in project visual/emblem) | No standalone alt attribute in inspected CSS/background usage | Same | Decorative background artwork; surrounding visual is hidden from assistive technology |

### 10.2 Interpretation and remaining checks

- Credential gallery/detail image alternatives are title-based and localized in both languages. Their exact rendered output still requires browser/accessibility verification.
- Project-card photos are intentionally treated as decorative in the inspected directory rows because their complete visual wrapper is `aria-hidden="true"`; the visible project title and summary carry the content. Do not add duplicate screen-reader announcements without a reasoned accessibility review.
- The owner portrait alternatives identify the person shown. The EduNivora founder portraits identify each founder separately.
- The helper `CertificatePreview.tsx` has an Arabic-only alternative in its own source; whether it is used by a current route must be confirmed before changing or removing it.
- This pass maps source strings and semantics only. It does not confirm contrast, image crop, loading behavior, responsive layout, actual screen-reader output, or image pixel contents.

**No image, alt attribute, caption, credential record, public copy, or application source was changed.**


## 11. Raw SHA-256 integrity manifest — 2026-12-25

**Completed:** raw SHA-256 values were computed from the exact binary file bytes retrieved from the GitHub Contents API in base64 form and decoded before hashing. These values are not Git blob IDs. Byte counts were checked against the inventory's recorded sizes. The manifest covers all 29 unique media assets listed in Sections 3–6; duplicate staging copies are excluded because they share the exact Git blob objects already represented by the public workshop assets.

| Repository path | Raw bytes | SHA-256 |
|---|---:|---|
| `public/images/arfat-alkamali.jpg` | 7,172 | `8e0df73304c0a283124b2a54ebc6008b7594a1e30124c41f877cc01e573958c7` |
| `public/images/mohammad-ghaleb-alaosimi.png` | 42,560 | `4b32a88dbf7f5985de21bee73fcbd3fa39fd7d2657fc221bdaae2a9fd4e347c8` |
| `app/icon.svg` | 380 | `b75ce22cfdad145f461cbdbdde39de69ceaa80aade7d16de693e32905bb38bf5` |
| `public/projects/photos/cryptolab-pro.jpg` | 285,049 | `71688bc030e303b54064ec265173205d299e5a2665ff75b03037235158f5b43e` |
| `public/projects/photos/academic-os.jpg` | 321,355 | `c62e5a5b765553c5b1e4af387eaad88b47b07e71022e5557e41962796d57561f` |
| `public/projects/photos/crypto-master-enterprise.jpg` | 169,128 | `23d0f453ed2dec215b68c1e0687330c08e675eafe0f694bab1dd17952dbeb001` |
| `public/projects/photos/virtual-pentesting-lab.jpg` | 165,278 | `1eb0b2b264344664c3cfd5cf5ae7386ae71ae68ae7f1ac265e18fc3acbc12119` |
| `public/projects/photos/vulnerability-research-lab.jpg` | 209,418 | `de4e0032f9902ff986a011da0dbede9bd46f2ebed41b2d4121f4038d51a717a4` |
| `public/projects/photos/network-security-projects.jpg` | 284,100 | `d320c0cf25587ea3f4d9e06f058233692b7dc47dfa81ff0f519d707611d21903` |
| `public/projects/photos/cybersecurity-portfolio.jpg` | 124,019 | `37044b056b3568ec9267f30f2ec38a52a592c9b30f0760261babd55d71bc1f03` |
| `public/projects/photos/tourism-platform.jpg` | 246,450 | `5f84e73fcc8665500058c07dcf108c4a28fd4bb4fe829667ab0deaea31060666` |
| `public/certificates/previews/Screenshot_٢٠٢٦١١٠٤-٠٢٤٤٣٢_(1).png` | 382,144 | `8d37d5d4a0eb2fc7c9d7efe1eaf619109cddd67a45c9bfabf73f1bc6d6c5d3cb` |
| `public/certificates/previews/Screenshot_٢٠٢٦١١٠٤-٠٢٤٥١٤_(1).png` | 420,356 | `b1995bcad26e370293edc98821e7a0439d09a0ec90912a2228697577592d6f9e` |
| `public/certificates/previews/Screenshot_٢٠٢٦١١٠٤-٠٢٤٥٢٦_(1).png` | 398,298 | `dbb44bd93145c04790b7a4f2f118f878a853438683c6c39aefe118dc56b439ea` |
| `public/certificates/previews/Screenshot_٢٠٢٦١١٠٤-٠٢٤٦٣١_(1).png` | 397,211 | `621dcfa8b22e4d73d6bbaa6790d253ed94d7e5da94e9824a1af857f0e985ec84` |
| `public/certificates/previews/Screenshot_٢٠٢٦١١٠٤-٠٢٤٦٥٣_(1).png` | 429,982 | `355ac8a17be1862348111a9d019db2652ca620f85edad17e0345096c8854f590` |
| `public/certificates/previews/Screenshot_٢٠٢٦١١٠٤-٠٢٤٧١٢_(1).png` | 350,900 | `9614a7b5847f11d1f416d8de7da0a39d645d18197df4f55f7f68d820c55c6f47` |
| `public/certificates/previews/Screenshot_٢٠٢٦١١٠٤-٠٢٤٧٢٧_(1).png` | 408,575 | `83a012e32b2456bd8cf2effc6f4df9dcd0d2f70d697d72a2d1a5ff23f4d59db6` |
| `public/certificates/previews/Screenshot_٢٠٢٦١١٠٤-٠٢٤٧٤٦_(1).png` | 388,282 | `b47d2820a8963e1cd0e2a3bd72fabdc505ffa0f561be12167d0fd2bc074b4a09` |
| `public/certificates/previews/Screenshot_٢٠٢٦١١٠٤-٠٢٤٩٠٩_(1).png` | 355,271 | `0edaf26830d3dec79dcf4002d8e08059f11c289e66d48ce079bdde511313e15d` |
| `public/certificates/shiraa-2026/workshop-01-ai-real-world-problems.png` | 276,612 | `3c8437427e20f908b2ae8eb46312b0b3325fd40de7afce08925f19ef935dffee` |
| `public/certificates/shiraa-2026/workshop-02-age-of-ai-agents.png` | 267,407 | `2bc23d94998eb82b9e617ad2e0f073636feda8e0aa64aedf1513cf9bf68f13ee` |
| `public/certificates/shiraa-2026/workshop-03-smart-automation-ai-agents.png` | 273,559 | `540ca05de52c38f65917a153db4181e9a751e8b6a4f5e826454f8ff13b89accf` |
| `public/certificates/shiraa-2026/workshop-04-risk-management.png` | 275,959 | `c23295b817c2bf977e35a9266a2f687513748d9cfb93046f584370cf70394e73` |
| `public/certificates/shiraa-2026/workshop-05-programming-languages.png` | 276,157 | `751843fef5dce1335004a3231d52a7e561ba48b45195a493ecb8a8abcd2a17c1` |
| `public/certificates/shiraa-2026/workshop-06-vibe-coding.png` | 270,095 | `7ea65db277b0400ac14e8ae1f81d2bffa2399e7b16f67416567ef4e99afcd295` |
| `public/certificates/shiraa-2026/workshop-07-ai-cybersecurity.png` | 273,779 | `67ea218f44e1071dc205ee8e028ce8acfb59d6534ada1743ef4df6667b833837` |
| `public/certificates/shiraa-2026/workshop-08-sales-360.png` | 272,019 | `1691dd8f978c144b1bec3235925b7b877604ddf1bc0b8d661d764ca5460aa8e5` |
| `public/projects/project-artwork.svg` | 7,517 | `ccf7c68db10bb5bc63513718e12528f1bc38f8bcb216af2e1fd751673aca188c` |

**Integrity note:** this manifest establishes a reproducible byte-level baseline for the exact integration-branch assets retrieved on this date. Recompute after any asset replacement or optimization. A matching SHA-256 indicates byte identity with this baseline; it does not establish ownership, licence, authenticity of certificate claims, or that the asset is currently rendered.

## 12. Source, creator, licence and permission register — evidence status

| Asset family | Evidence currently present in repository | Still required before rights metadata can be marked complete |
|---|---|---|
| Owner portrait | Repository identifies the image as the owner's profile image; the same asset is used in Home, About and EduNivora founder profile source. | Record original creator/source and confirm public-display permission/ownership record; do not alter the portrait or identity. |
| EduNivora co-founder portrait | Repository identifies the depicted person by name and uses the image on the co-founder profile. | Confirm the co-founder's permission for public display and record original creator/source. |
| Eight project-card photographs | `public/projects/photos/SOURCES.md` records Unsplash as source and the exact eight photo IDs; it explicitly says these are illustrative editorial photos, not product screenshots. | Capture each exact Unsplash photo-page URL, photographer/creator, retrieval date, applicable licence/version and attribution obligations. Do not infer photographer identity or page URL from the photo ID. |
| Nine professional credential previews | Canonical credential records map every preview path to a stable credential slug, issuer and credential record; source contains Credly verification URLs for the eight badge-backed records where provided. | Record owner-provided source/acquisition context and issuer/credential verification reference per item; distinguish display of a personal certificate image from any claim that the portfolio is an issuer-authorized certificate host. |
| Eight SHIRAA workshop certificates | Canonical credential records map each file to a workshop slug, issuer label (Educational Master Central), date and gallery entry; repository describes them as original certificate images. | Record owner-provided source/acquisition context and any issuer/organizer display conditions. Do not infer a broader licence from possession of a certificate. |
| Project artwork SVG | Exact repository asset and consuming visual contexts are identified; artwork is treated as decorative. | Record creator, creation source, any third-party elements and applicable licence/permission. |
| Site icon | Exact repository path and blob identity recorded. | Record whether it is owner-created, commissioned, or based on third-party artwork and document the applicable permission/licence. |

### 12.1 Governance rules

- Rights metadata is incomplete until source/creator and permission/licence are evidenced; a missing field is not a reason to remove or downgrade an existing asset.
- Public display of an owner's personal certificate does not imply that the issuer endorses the website or grants a general redistribution licence.
- The EduNivora co-founder portrait must not be treated as cleared solely because it is present in the repository.
- The Unsplash source note is useful provenance but is not a substitute for per-photo creator/page/licence evidence.
- No rights statement, licence badge, photographer credit, or permission claim may be added to public pages until its evidence is recorded.
- Raw SHA-256 checksums are integrity metadata only and must not be presented as proof of rights or authenticity.

**This update is documentation-only.** No image, code, project claim, alt text, page, route, or deployment was changed.
