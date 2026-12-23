# DIPEP — Decision Record (Initial)

Date: 2026-12-23
Status: Approved as planning decisions; implementation not started.

## DEC-001 — Official English identity
- Decision: Use **Arfat Abdullah Hussein AlKamli** as the official full English personal name across canonical identity references.
- Arabic identity: عرفات الكاملي.
- Preserve issuer-issued credential names and historical records; do not rewrite them blindly.
- Scope: profile identity, authored metadata, Person structured data, CV/profile references, and future brand consistency review.
- Status: Approved.

## DEC-002 — Domain extension
- Decision: Target a personal domain with the **.com** extension.
- Exact domain label: Not selected.
- Availability, price, registration, ownership, DNS, Vercel assignment, and migration: not yet verified or executed.
- Until a final domain is selected and connected, production canonical URLs remain unchanged.
- Status: Extension approved; exact domain pending.

## DEC-003 — Root locale
- Decision: Arabic is the default locale.
- Intended behavior: permanent HTTP redirect from `/` to `/ar` (301 or 308 selected after implementation review).
- English remains independently addressable under `/en`.
- No production routing change is authorized by this record alone.
- Status: Approved; implementation pending.

## Change control
These decisions are planning inputs only. Do not modify production or purchase/register a domain without a separately reviewed implementation plan and explicit execution approval.