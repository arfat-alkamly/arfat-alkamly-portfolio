# ARFAT ALKAMALI — Digital Identity Platform

Bilingual professional identity and portfolio platform for Arfat Alkamali.

## Public application

- Next.js + React + TypeScript + Tailwind CSS.
- Arabic and English, RTL/LTR.
- Production branch: `portfolio`.
- Hosting: Vercel.
- Production URL: https://arfat-phi.vercel.app/

The existing public application is the protected product baseline. Preserve verified content, URLs, visual value and behavior through DIPEP change control.

## Independent administration application

The private owner-only administration application lives under `apps/admin/`. It has its own React/Vite frontend, Cloudflare Worker API, Neon PostgreSQL database and authentication boundary. It is not deployed with the public Next.js/Vercel app.

Key references:
- `apps/admin/README.md`
- `docs/DIPEP/ADMIN_PLATFORM_DESIGN.md`
- `docs/DIPEP/ADMIN_API_CONTRACTS.md`
- `docs/DIPEP/DOMAIN_MODEL_AND_ERD.md`
- `docs/DIPEP/IMPLEMENTATION_PROGRESS_2026-12-19.md`

## Development

Public website: `npm install`, `npm run dev`, `npm run typecheck`, `npm run build`.

Admin app: `cd apps/admin`, `npm install`, `npm run dev`.

## DIPEP

The authoritative scope, standards, phases, acceptance and approval gates remain in `docs/DIPEP/MASTER_PLAN.md`. Supporting specifications, methodology, contracts, threat model, quality framework, traceability and execution registers remain under `docs/DIPEP/`.

## Integrity and security

- Attribute work, credentials and organizations only with verified ownership/contribution evidence.
- Never invent metrics, screenshots, credentials, publication state or test results.
- Keep drafts, private submissions, secrets, sessions and operational records out of public delivery.
- Preserve the restricted public-disclosure boundary for AEGIS-TITAN.
- No merge or production deployment without the applicable DIPEP owner gate.