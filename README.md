# ARFAT ALKAMLI — Digital Identity Platform

Bilingual professional identity and portfolio platform for Arfat Alkamli, covering cybersecurity, networks, software engineering, academic work and research.

## Public application

- Framework: Next.js 15
- UI: React 19, TypeScript, Tailwind CSS
- Localization: Arabic and English, with RTL/LTR presentation
- Current production branch: `portfolio`
- Current public hosting: Vercel
- Production URL: https://arfat-phi.vercel.app/

The public application is the existing product baseline. Its approved content, URLs, design value and existing functionality must be preserved through DIPEP change control.

## Development

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## DIPEP engineering program

The Digital Identity Platform Engineering Program governs architecture, security, quality, content integrity, implementation and release.

Core project documentation is maintained under `docs/DIPEP/`:

- `MASTER_PLAN.md` — authoritative program scope, standards, phases and acceptance.
- `PHASE_EXECUTION_SPECIFICATIONS.md` — phase work packages and exit criteria.
- `EXECUTION_METHODOLOGY.md` — owner-approved execution method and impact-analysis rules.
- `SYSTEM_DESIGN_CONTRACTS.md` — logical architecture and interface contracts.
- `SECURITY_PRIVACY_THREAT_MODEL.md` — threat and privacy requirements.
- `QUALITY_VERIFICATION_FRAMEWORK.md` — quality scorecard and verification evidence.
- `EXECUTION_REGISTERS.md` — task state, decisions and evidence references.
- `PRODUCT_VISION_AUDIENCES_AND_SCOPE.md` — product vision and scope.
- `PUBLIC_VISITOR_AND_OWNER_JOURNEYS.md` — public and future owner journeys.
- `CONTENT_TAXONOMY_OWNERSHIP_AND_VISIBILITY.md` — content taxonomy, ownership and visibility rules.
- `FUNCTIONAL_AND_NON_FUNCTIONAL_REQUIREMENTS.md` — stable functional/non-functional requirements and unresolved decisions.
- `REQUIREMENTS_TRACEABILITY_AND_VERIFICATION_MATRIX.md` — requirement-to-phase/test mapping and evidence rules.

## Independent administration platform

A separate owner-only administration application is part of the DIPEP target architecture. It is planned as an independently deployed application, with Cloudflare Workers as the owner's intended hosting direction. The public website remains a separate application and deployment.

The administration application has **not** been implemented or deployed. Database, object-storage, authentication, analytics and provider decisions remain subject to Phase 1 architecture decisions and explicit owner approval. Do not infer that Neon, Prisma or any other database provider is currently configured.

## Integrity and security

- Attribute work, credentials and organizations only on verified ownership/contribution evidence.
- Never fabricate metrics, analytics, screenshots, credentials, publication state or test results.
- Keep drafts, private submissions, secrets, sessions and operational records out of public delivery.
- Preserve the restricted public-disclosure boundary for AEGIS-TITAN.
- No implementation, integration, merge or production deployment occurs without the applicable DIPEP owner gate.
