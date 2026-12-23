# DIPEP Public Site — SEO, Routing and UX Read-only Audit

**Date:** 2026-12-23  
**Production branch inspected:** `portfolio`  
**Production HEAD from prior verified baseline:** `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`  
**Scope:** Read-only GitHub source inspection and live HTTP/browser-content inspection of the production domain. No production source, Vercel settings, DNS, Search Console or site content was changed.

## 1. Executive summary

The production site is publicly reachable in Arabic and English. The live `robots.txt` is permissive and points to a live sitemap. The sitemap endpoint reports 72 URLs and includes both locale variants for the primary pages, nine project details and 17 credential details.

Three confirmed gaps remain:

1. `/llms.txt` returns HTTP 404.
2. `/` serves the Arabic homepage at the root URL rather than issuing the approved permanent locale redirect to `/ar`. Its canonical points to `/ar`, but a canonical tag is not an HTTP redirect.
3. Page-level social metadata is inconsistent on sampled detail pages: the Academic OS page has project-specific Open Graph title/description, while its Twitter title/description inherit generic homepage values. The sampled EduNivora page likewise has its own Open Graph title/description but generic homepage Twitter metadata.

The audit does not establish Google index coverage. Search Console remains the authoritative source for indexing status.

## 2. Live production checks

Read-only fetches were performed against the production origin:

| URL | Observed result | Interpretation |
|---|---|---|
| `/` | Arabic homepage rendered; final URL remained `/`; canonical is `/ar` | No HTTP redirect to the approved Arabic root |
| `/ar` | Arabic homepage rendered; canonical `/ar` | Locale route works |
| `/en` | English homepage rendered; canonical `/en` | Locale route works |
| `/robots.txt` | HTTP fetch succeeded; allows all and references `/sitemap.xml` | Basic crawler access configured |
| `/sitemap.xml` | Live XML-derived listing titled “Sitemap (72 URLs)” | Sitemap endpoint is available |
| `/llms.txt` | HTTP 404 / page_not_found | Confirmed missing resource |

The sampled homepage metadata has page-specific title, description, canonical, Open Graph and Twitter fields. Arabic and English locale pages have distinct titles/descriptions and canonical URLs.

## 3. Source findings

### ROUTE-01 — Root locale redirect is not implemented

**Severity:** High — approved routing requirement  
**Evidence:** `middleware.ts` and live root fetch.

The middleware internally rewrites explicit `/ar` and `/en` URLs to unprefixed routes and stores the selected locale in a cookie. For an unprefixed root path it chooses Arabic by default and calls `NextResponse.next()`; it does not redirect `/` to `/ar`. Live inspection confirms the root URL remains `/` while its canonical points to `/ar`.

**Required outcome:** Implement an explicit HTTP redirect from `/` to `/ar` (preserving the agreed Arabic default), with a carefully tested status and cookie behavior. Keep direct `/ar` and `/en` routes working, preserve query strings where appropriate, and verify no redirect loop or locale leakage. This is a public-site route change and requires the normal isolated implementation branch and owner approval before merge/deploy.

### SEO-01 — llms.txt is absent

**Severity:** Medium  
**Evidence:** live `/llms.txt` fetch returned 404; no root `llms.txt` or route handler was found in the previously inspected `portfolio` source tree.

**Required outcome:** Add a concise, maintained `llms.txt` that describes the public site, canonical language routes, core sections, project/research/credential directories, and contact/identity links. It must not expose private admin paths, secrets, internal AEGIS-TITAN details, unpublished content, or claims not present on public pages. Verify the response is HTTP 200, plain text, and indexable as intended.

### SEO-02 — Detail-page social metadata is not fully localized

**Severity:** Medium  
**Evidence:** live production samples `/ar/projects/academic-os`, `/en/projects/academic-os`, and `/ar/organizations/edunivora`.

The Academic OS project page exposes project-specific Open Graph title and description. Its Twitter card title/description, however, are inherited from the generic homepage metadata. The EduNivora page also has specific Open Graph title/description while its Twitter metadata remains generic homepage content. The English research page similarly exposes a generic homepage Twitter title/description despite its research-specific page title and description.

**Required outcome:** Ensure each important route emits matching localized Open Graph and Twitter title, description, canonical URL, and suitable image/alt text. Validate Arabic and English project, credential, research, organization, and home routes separately. Do not assume root metadata inheritance is appropriate for detail pages.

### ID-01 — Public identity name variants need one governed mapping

**Severity:** Medium  
**Evidence:** `app/layout.tsx`, `lib/structured-data.ts`, and sampled page metadata.

The root Person JSON-LD uses the Arabic name as `name` and the short Latin brand form `Arfat Alkamli` as `alternateName`. The shared structured-data helper reverses the primary/alternate language order. Metadata authors and page titles use the short form. This is inconsistent with the approved full English identity `Arfat Abdullah Hussein AlKamli`, while the short brand form remains useful for compact display.

**Required outcome:** Define one explicit identity mapping for Arabic display name, approved full English identity, and short brand/display name. Use it consistently across Person JSON-LD, author metadata, Open Graph/Twitter, profile pages and locale alternates without changing issuer-provided credential names.

### SEO-03 — Credential structured data uses Arabic detail URLs

**Severity:** Low/Medium  
**Evidence:** `lib/structured-data.ts`.

`credentialsJsonLd()` constructs each credential item URL using `/ar/credentials/{slug}` regardless of the page locale. This is not necessarily invalid for an ItemList, but it means the English credentials page's structured-data item links are not localized.

**Required outcome:** Pass the active locale to the structured-data builder or intentionally publish stable language-neutral item URLs; validate the generated ItemList with a structured-data validator after implementation.

### NAV-01 — Navigation density and mobile discovery need UX validation

**Severity:** Medium — UX/accessibility verification  
**Evidence:** `components/SiteHeader.tsx` and `app/globals.css`.

The primary navigation has nine links. At widths up to 900px it becomes a horizontally scrollable, non-wrapping row; the header stacks its contents. This preserves access to the links but can hide destinations beyond the initial viewport. There is no dedicated collapsed menu control in the inspected header component.

Positive controls observed: semantic `nav` with localized `aria-label`, `aria-current="page"` on the active link, visible keyboard focus styling, and reduced-motion handling for navigation animations.

**Required outcome:** Conduct keyboard and mobile viewport testing at 320, 375, 390, 768 and 1024 CSS pixels. Decide whether a compact disclosure menu or a clearly discoverable horizontal navigation treatment is best. Preserve direct link semantics, keyboard operation, visible focus, active state, and reduced-motion behavior. Do not redesign solely for visual novelty.

### CONTENT-01 — Sitemap is statically generated from local data

**Severity:** Medium — future architecture dependency  
**Evidence:** `app/sitemap.ts`.

The sitemap derives project and credential detail URLs from local TypeScript arrays and hard-coded static routes. It is not currently driven by Neon or publication lifecycle. This matches the present public data architecture but will need a deliberate source adapter when the approved public integration is introduced.

**Required outcome:** Keep the current reliable sitemap until a public content API is actually accepted and populated. Later, include only canonical published/public records with complete locale translations, maintain hreflang alternates, and preserve static fallback behavior during migration. Never expose drafts/private records in sitemap output.

## 4. Positive controls confirmed

- `robots.txt` is live and points to the sitemap.
- Sitemap reports 72 URLs and includes Arabic/English route alternates.
- Arabic and English homepages render and return distinct page title/description/canonical metadata.
- The middleware carries locale into server rendering; explicit locale routes are handled.
- Global metadata sets `index, follow`.
- Shared CSS includes visible focus styling and `prefers-reduced-motion` handling.
- The header uses semantic navigation and marks the active page.
- Project details contain substantial structured case-study sections and page-specific Open Graph metadata on the sampled route.

## 5. Verification limitations

- No Google Search Console property or coverage report was accessed; indexing state remains unverified.
- No Lighthouse, CrUX/Core Web Vitals, axe, screen-reader or real-device test was run in this read-only source/live-fetch pass.
- Only representative production pages were sampled; this is not a 72-URL crawl.
- No production branch, Vercel project setting, DNS, database, or Search Console property was modified.

## 6. Recommended implementation order

1. Route root `/` to `/ar` with regression coverage for both locales and query strings.
2. Add and validate public `/llms.txt` with a strict public-information allowlist.
3. Normalize identity mapping and page-level OG/Twitter metadata.
4. Localize credential ItemList URLs or document the stable URL policy.
5. Run mobile navigation, keyboard, screen-reader, contrast and reduced-motion checks; then make only evidenced UX changes.
6. Preserve static sitemap behavior until public content integration has a verified published dataset and contract.
7. Verify Google indexing in Search Console when access/evidence is available.

**Disposition:** This is a read-only audit report. It does not authorize production changes. The root redirect and metadata/llms fixes should be implemented on an isolated public-site branch, tested, reviewed for cross-route impact, and presented for approval before merge or deployment.
