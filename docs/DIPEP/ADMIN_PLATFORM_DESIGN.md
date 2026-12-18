# DIPEP — Administration Platform Design

**Date:** 2026-12-19 · **Status:** foundation design implemented; full CMS contracts remain in progress.

## Application boundary

The administration portal is an independently built and deployed application under `apps/admin`. It shares the DIPEP product and governed data model but does not share the public Next.js runtime or Vercel deployment.

## Runtime decisions

| Concern | Decision |
|---|---|
| UI | React SPA + Vite |
| Edge/API | Cloudflare Worker + Workers Static Assets |
| CLI/config | Cloudflare CLI `cf`, typed `cloudflare.config.ts` |
| Database | Neon PostgreSQL 17, AWS EU Central (Frankfurt) |
| Data branch | Neon `development` |
| ORM/driver | Drizzle + Neon serverless HTTP driver |
| Authentication | Neon Managed Better Auth |
| JWT verification | EdDSA via JWKS, issuer/audience/expiry checked |
| Authorization | Verified identity plus active owner allowlist row |
| Media | Cloudflare R2 selected; account activation required before bucket provisioning and upload implementation |
| Public site | Existing Next.js/Vercel production remains isolated |

## Authentication boundary

Neon Auth is provisioned on development. Email/password sign-in is enabled, public sign-up is disabled, email verification is required, OTP verification is configured, and sessions are revoked on password reset. The Worker verifies short-lived EdDSA tokens. A valid identity alone is not sufficient: every admin endpoint also requires an active matching `admin_accounts` row by Auth user ID and verified email. No owner account has yet been provisioned.

Managed Neon Auth currently does not expose MFA in its supported plugin set. This is a development-stage limitation, not final production acceptance. A compensating control or stronger approved identity design is required before production acceptance.

## Canonical data model

The first schema contains:
- `content_items`: stable identity, content type, slug, ownership basis, visibility, lifecycle and JSON payload version.
- `content_translations`: Arabic/English title, summary, body and SEO fields.
- `content_relations`: typed relationships among projects, skills, credentials, organizations and related content.
- `taxonomy_terms` / `content_terms`: reusable categories, technologies, topics, issuers, skills and tags.
- `media_assets` / `media_translations` / `content_media`: object metadata, visibility, localized alt text and content associations.
- `content_revisions`: recoverable snapshots.
- `admin_accounts`: owner authorization allowlist.
- `audit_events`: administrative/security event history.
- `site_settings`: governed settings.

Type-specific payloads must be validated before persistence. Public projections may expose only PUBLIC + PUBLISHED content and must never serialize private or sensitive records.

## Initial API

- `GET /api/health`: non-sensitive runtime readiness.
- `GET /api/admin/me`: owner-only identity.
- `GET /api/admin/overview`: owner-only real content counts.
- `GET /api/admin/content` and `GET /api/admin/content/{id}`: owner-only search/list/detail.
- `POST /api/admin/content`, `PATCH /api/admin/content/{id}` and `POST /api/admin/content/{id}/archive`: owner-only draft/review creation, versioned updates and soft archival with revision/audit records.
- `POST /api/admin/content/{id}/publish`: owner-only publishing gate requiring public visibility, review state and complete ar/en translations.
- `GET /api/admin/content/{id}/revisions` and `GET /api/admin/audit`: owner-only revision and audit history.
- `GET /api/public/content`: unauthenticated, cacheable read model for published/public records only, with locale completion, CORS origin allowlist and per-content-type field projection.

Owner-only content CRUD, publication, revisions, audit, and public projection endpoints have been implemented in source. Media upload, taxonomy/relation management, import execution, and public website integration remain implementation work.

## Import safety

Existing TypeScript content remains the factual source. Before import, inventory every source, map fields, preserve both locales and all verified links/media/dates, record ownership and visibility, exclude restricted AEGIS-TITAN details, produce a reconciliation report and obtain owner review. The content import preparation pipeline targets 103 source records across profile, education, leadership experience, projects, credentials, skills, labs and research. The profile catalogue is now consumed by both About locales and the CV. It generates stable UUIDs and a source-hash manifest. Import remains gated pending owner review; no content has been imported. The active public source inventory is captured in `CONTENT_SOURCE_INVENTORY.md`; duplicated/legacy sources must be reconciled before import.

## 9. Existing content source inventory

The source inventory is documented in `CONTENT_SOURCE_INVENTORY.md`. The current production baseline has 9 project records, 17 credential records, 44 active UI skills, 17 active labs and 13 paired bilingual research ideas. Some secondary files and CV/page modules duplicate or diverge from the active UI sources. No bulk import may begin until those duplicates are reconciled and the owner reviews the dry-run report.