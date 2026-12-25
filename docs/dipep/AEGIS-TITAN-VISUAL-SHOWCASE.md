# AEGIS-TITAN — Visual Showcase Content
## محتوى العرض البصري

**Document ID:** DIPEP-AEGIS-VISUAL-001  
**Status:** Draft — owner approval required  
**Scope:** Public-facing, non-technical visual presentation only  
**Governing rule:** The AEGIS-TITAN strict visual-only disclosure override in `PROJECTS_DOCUMENTATION_AND_SHOWCASE_PLAN.md` takes precedence.

---

## 1. Disclosure boundary

This document is limited to:
- Project name and approved visual identity.
- Owner-approved, non-technical description.
- Owner-approved public attribution.
- Independently created visual concepts labelled `[Concept]`.

It must not contain or link to internal project material, technical documentation, technologies, architecture, diagrams, screenshots, code, operational evidence, or private repository contents. No technical README or public repository CTA is part of this showcase.

## 2. Public copy — English

### Project title
**AEGIS-TITAN**

### Short description
[OWNER INPUT REQUIRED — provide one or two sentences describing the broad purpose and vision without technical details.]

### Owner attribution
[Use only the owner's approved public name and attribution wording.]

### Visual note
Selected artwork is conceptual presentation material. It is not a project screenshot, operational scene, deployment photograph, or evidence of implementation.

## 3. النص العام — العربية

### اسم المشروع
**AEGIS-TITAN**

### الوصف المختصر
[يتطلب اعتماد المالك — جملة أو جملتان تصفان الهدف والرؤية بصورة عامة، دون أي تفاصيل تقنية.]

### نسبة الملكية
[يُستخدم الاسم العام وصياغة نسبة الملكية التي يعتمدها المالك فقط.]

### تنويه بصري
الأعمال الفنية المعروضة تصورات بصرية مستقلة [Concept]، وليست لقطات من المشروع أو مشاهد تشغيل فعلية أو صوراً لبنية منشورة أو أدلة على التنفيذ.

## 4. Visual direction

- Premium Black-Box Showcase.
- Deep navy and black foundations, metallic silver, and restrained electric-blue highlights.
- Monumental, cinematic composition with confident typography and restrained motion.
- Abstract, non-reconstructive visual storytelling only.
- No fabricated technical interfaces, diagrams, workflows, code, data, or screens.
- All generated imagery remains visibly classified as `[Concept]`.

## 5. Asset manifest

| Asset ID | Intended use | Classification | State | Repository path | Approval |
|---|---|---|---|---|---|
| AT-VIS-001 | Primary cinematic hero | [Concept] | Preview generated in conversation; review required | Not assigned | Pending |
| AT-VIS-002 | Emblem / wordmark composition | [Concept] | Not started | Not assigned | Pending |
| AT-VIS-003 | Wide banner and responsive crops | [Concept] | Not started | Not assigned | Pending |
| AT-VIS-004 | Owner portrait editorial composition | [Concept] | Not started | Not assigned | Pending identity-fidelity review |
| AT-VIS-005 | Abstract atmospheric gallery scenes | [Concept] | Not started | Not assigned | Pending |
| AT-VIS-006 | Arabic and English presentation variants | [Concept] | Not started | Not assigned | Pending |

### Asset intake requirements

Before an asset is committed:
1. The owner reviews the actual preview.
2. The owner confirms wording and public suitability.
3. Any owner portrait passes strict identity preservation review against the approved original.
4. The asset is exported and optimized without changing its classification.
5. The manifest records filename, format, dimensions, file size, alt text (AR/EN), creator/source, checksum where available, and approval state.
6. The exact final asset is added to the DIPEP documentation branch; preview-only or rejected versions are excluded.

## 6. Page content structure

1. Cinematic hero with project name and approved short description.
2. Curated concept gallery, each item labelled `[Concept]`.
3. Brief owner attribution using approved public wording.
4. Clear visual-concept disclaimer.
5. No technical sections, technology badges, architecture, diagrams, project screenshots, or links implying public access to private materials.

## 7. Visual page specification

This section defines the public-facing presentation only. It is not a technical design, system diagram, or description of the project itself.

### 7.1 Page sequence

1. **Opening / hero**
   - Large, unmistakable AEGIS-TITAN wordmark.
   - One approved non-technical statement, if supplied.
   - A single dominant [Concept] artwork.
   - A subtle visual cue to continue into the gallery; no repository or technical CTA.

2. **Visual gallery**
   - A small, curated set of independent [Concept] artworks.
   - Each artwork receives a short editorial caption and a visible [Concept] label.
   - Keep captions descriptive of the artwork, not claims about real project capabilities or facilities.

3. **Owner attribution**
   - A concise owner credit using only approved public wording.
   - Optional genuine owner portrait only after identity-fidelity review and explicit approval.
   - Do not infer titles, roles, credentials, or ownership percentages.

4. **Disclosure note**
   - State clearly that the imagery is conceptual and does not depict the real system, its operation, or its internal environment.
   - Keep the note readable and close to the visual content, not hidden in a footer-only legal notice.

### 7.2 Visual hierarchy and behavior

- The project name is the strongest typographic element.
- Use generous negative space and a restrained palette; avoid crowded panels, decorative dashboards, fake terminal windows, and simulated system screens.
- Use one dominant hero image rather than a collage of unrelated effects.
- Gallery images should feel like one coherent visual collection while remaining individually understandable.
- Motion, if used, must be subtle, non-essential, and never required to understand the page.
- Avoid flashing, rapid zooms, aggressive parallax, or motion that competes with the content.
- All essential information remains readable when motion is disabled.

### 7.3 Responsive presentation

- On narrow screens, preserve the project name, core artwork, concept label, and disclosure note without requiring horizontal scrolling.
- Crop images deliberately for portrait and landscape viewports; never stretch artwork or crop away the main emblem.
- Keep captions and attribution readable at small sizes.
- Ensure Arabic and English layouts retain equivalent content hierarchy and visual quality.

### 7.4 Accessibility and content clarity

- Provide meaningful Arabic and English alternative text for informative artwork; use empty alternative text only for purely decorative imagery.
- Maintain readable contrast for all text and labels.
- Do not place essential wording only inside generated artwork.
- Keep [Concept] labels visible against every image background.
- Ensure the disclosure statement is available as selectable page text in both locales.
- Respect reduced-motion preferences and preserve keyboard-accessible navigation.

## 8. Asset delivery and review specification

### 8.1 Required manifest fields

For every final asset, record:

| Field | Requirement |
|---|---|
| Asset ID | Stable identifier from the asset register |
| Filename | Final, descriptive filename |
| Classification | Always [Concept] for generated showcase artwork |
| Intended placement | Hero, emblem, banner, gallery, or portrait editorial |
| Locale | Arabic, English, or locale-neutral |
| Format | Actual exported format |
| Dimensions | Final pixel width × height |
| File size | Actual exported size |
| Alternative text | Approved AR and EN text |
| Source | Independently generated artwork or approved original portrait |
| Checksum | Record when available after final export |
| Review state | Draft, review required, approved, or rejected |
| Approval reference | Owner decision/date when approved |

### 8.2 Review gates

**Gate A — Creative review**
- Composition, visual coherence, palette, typography, and overall quality.
- No accidental text, symbols, or visual elements that resemble technical screens or diagrams.
- No misleading implication that the artwork depicts a real environment.

**Gate B — Disclosure review**
- Confirm the asset was created independently of project internals.
- Confirm the [Concept] classification is visible and accurate.
- Reject any image that appears to reveal or reconstruct private project details.

**Gate C — Identity review (portrait only)**
- Compare against the approved original portrait.
- Preserve the exact person's facial identity, proportions, expression, and defining features.
- Permit only non-identity edits such as lighting, color, background, crop, and composition.
- Reject any altered, substituted, synthetic, or lookalike face.

**Gate D — Publication readiness**
- Confirm owner approval, final export, alt text, dimensions, file size, and checksum where available.
- Confirm the final asset is the exact reviewed version.
- No asset moves to an approved/public state based on a draft preview alone.

### 8.3 File naming convention

Use a consistent, descriptive naming pattern without embedding private project information:

`aegis-titan-[asset-purpose]-[locale]-[variant].[format]`

Examples are naming patterns only, not confirmation that those files exist:
- `aegis-titan-hero-neutral-v1.webp`
- `aegis-titan-gallery-en-v1.webp`
- `aegis-titan-gallery-ar-v1.webp`

## 9. Approval checklist

- [ ] Owner-approved English description.
- [ ] Owner-approved Arabic description.
- [ ] Owner-approved attribution wording.
- [ ] Visual identity and emblem direction approved.
- [ ] Every image reviewed and classified [Concept].
- [ ] Portrait identity fidelity confirmed, if portrait is used.
- [ ] No technical or reconstructive disclosure.
- [ ] No public link that implies access to private project contents.
- [ ] Responsive, accessible presentation approved before implementation.
- [ ] Asset manifest completed for every final image.
- [ ] Final exports match the exact previews approved by the owner.

## 10. Change log

- **2026-12-25:** Initial bilingual visual-showcase content framework and asset register created. No project internals were inspected or used. The initial hero is recorded as a conversation preview only and has not been committed as an image asset.
- **2026-12-25:** Added a non-technical page sequence, responsive and accessibility expectations, asset delivery metadata, review gates, and file-naming guidance. No project internals were accessed or used.
