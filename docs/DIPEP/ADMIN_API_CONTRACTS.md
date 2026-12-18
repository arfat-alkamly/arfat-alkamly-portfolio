# DIPEP — Administration API Contracts

**Status:** initial read-only owner endpoints implemented · **Date:** 2026-12-19

## Common rules

- Admin routes require a Bearer JWT issued by Neon Managed Auth.
- Verify EdDSA signature, issuer, audience, expiry and required claims using the development JWKS.
- Match both immutable Auth user ID and verified email against an active `admin_accounts` row.
- Never trust client-supplied roles, owner IDs, visibility or publication status.
- JSON responses are no-store; errors must not reveal secrets, stack traces or token details.
- Public sign-up is disabled.

## Implemented endpoints

| Method | Route | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public, non-sensitive | Runtime configuration state |
| GET | `/api/admin/me` | Active owner | Owner identity |
| GET | `/api/admin/overview` | Active owner | Real counts by content type and lifecycle |

## Planned route families

- `/api/admin/content`: paginated CRUD, archive/restore and revision history.
- `/api/admin/taxonomy`: categories, skills, technologies and relationships.
- `/api/admin/media`: authenticated uploads, inspection, association and safe deletion.
- `/api/admin/settings`: owner-only settings.
- `/api/public/content`: published public projections only.

Every mutation requires validated input, explicit lifecycle policy, audit event, duplicate/idempotency handling and acceptance criteria before implementation.