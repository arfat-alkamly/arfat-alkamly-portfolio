# DIPEP — Administration API Contracts

**Status:** owner-only content API and public read projection implemented in source; not runtime-verified  
**Date:** 2026-12-19

## Common rules

- Admin routes require a Bearer JWT issued by Neon Managed Auth.
- Verify EdDSA signature, issuer, audience, expiry and required claims using the configured Neon development JWKS.
- Match both immutable Auth user ID and verified email against an active `admin_accounts` row.
- Never trust client-supplied roles, owner IDs, visibility or publication status.
- Public sign-up is disabled. Only the explicitly provisioned owner account can use the admin API.
- Mutations require same-origin checks, validated input, optimistic version checks, a content revision and an append-only audit event.
- Runtime DB permissions do not allow table deletes, owner allowlist writes, audit mutation or revision mutation.
- Admin API responses are no-store. Public content responses are cacheable only on success; public errors are no-store.
- Public CORS is restricted to the explicitly configured website origins.

## Implemented endpoints

| Method | Route | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public, non-sensitive | Reports whether required runtime bindings are configured; it does not prove database connectivity. |
| GET | `/api/admin/me` | Active owner | Returns the allowlisted owner identity. |
| GET | `/api/admin/overview` | Active owner | Real counts by content type and lifecycle. |
| GET | `/api/admin/content` | Active owner | Paginated/filterable content registry. |
| POST | `/api/admin/content` | Active owner | Create a draft content record with Arabic/English translation inputs. |
| GET | `/api/admin/content/:id` | Active owner | Retrieve a content record and its translations. |
| PATCH | `/api/admin/content/:id` | Active owner | Update content with expected-version concurrency control and revision/audit records. |
| POST | `/api/admin/content/:id/publish` | Active owner | Publish only a public, review-state record with complete Arabic and English translations; includes AEGIS-TITAN disclosure checks. |
| POST | `/api/admin/content/:id/archive` | Active owner | Soft-archive a record; no hard-delete route exists. |
| GET | `/api/admin/content/:id/revisions` | Active owner | Read immutable revision history. |
| GET | `/api/admin/audit` | Active owner | Read append-only audit history. |
| GET | `/api/public/content` | Public, origin allowlist | Read only published/public records with complete requested-locale translations and per-type field projections. |

## Public read projection

`GET /api/public/content` accepts optional query parameters:

- `type`: a supported content type.
- `slug`: a lowercase, hyphenated content slug.
- `locale`: `ar` or `en`.
- `limit`: bounded to 1–100 records.

The response excludes drafts, review items, archived items, private/hidden records, and incomplete translations. Per-content-type payload/body allowlists prevent internal administrative fields from being exposed. Credential projections may include the verified Credly URL and the reachable public PDF document URL; private verification metadata and credential codes remain excluded.

AEGIS-TITAN publication is restricted to the approved high-level public copy. Its internal modules, architecture, implementation details, sensitive research notes and non-public artifacts must never be added to public content.

## Not implemented yet

- `/api/admin/taxonomy`: taxonomy and relationship management.
- `/api/admin/media`: authenticated upload, inspection, association and lifecycle management. Blocked on enabling Cloudflare R2 in the account and provisioning a private bucket.
- `/api/admin/settings`: owner-only platform settings.
- Public Next.js website consumption of the API. The website remains on its existing static source data until the separate integration phase.
- Restore workflow for archived content.
- Automated rate limiting and full observability/alerting policies.

These endpoints are not implied by the current source implementation. No media upload, taxonomy or settings endpoint should be considered available until implemented and verified.
