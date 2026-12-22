# DIPEP — Database Compatibility Audit

**Date:** 2026-12-23  
**Scope:** Read-only inspection of Neon development branch  
**Project:** `wandering-poetry-36251011`  
**Branch:** `br-orange-cake-bhkl0lsz`  
**Database:** `neondb`  
**Result:** Application content-type set matches the live database constraint; no database writes or schema changes were performed.

## 1. Public table inventory

| Table | Rows |
|---|---:|
| `content_items` | 60 |
| `content_translations` | 120 |
| `content_revisions` | 60 |
| `audit_events` | 1 |
| `media_assets` | 0 |
| `media_translations` | 0 |
| `taxonomy_terms` | 0 |
| `site_settings` | 0 |
| `content_media` | 0 |
| `content_relations` | 0 |
| `content_terms` | 0 |

The public schema also contains `admin_accounts`, `admin_login_attempts` and `owner_setup_tokens`. Neon Auth maintains its own `neon_auth` schema separately.

## 2. Existing content distribution

| Content type | Records | Current status |
|---|---:|---|
| credential | 17 | draft / owner_private |
| lab | 17 | draft / owner_private |
| project | 9 | draft / owner_private |
| research | 13 | draft / owner_private |
| skill | 4 | draft / owner_private |
| **Total** | **60** | **all draft / owner_private** |

The 120 translations and 60 revisions are already present. Do not re-import these records until source provenance and manifest lineage are confirmed.

## 3. Contract compatibility

- The application's fourteen supported content types match the live database CHECK constraint on `content_items.content_type`.
- Live status values are `draft`, `review`, `published`, `archived`; visibility values are `public`, `owner_private`, `sensitive`, `operational`.
- Translation locales are `ar` and `en`; translation statuses are `draft`, `review`, `complete`.
- Read-only validation of required payload fields for the five populated types found zero violations: project (9), credential (17), skill (4), lab (17), research (13).
- Existing content remains private and draft. No content was published, changed or deleted.

## 4. ORM/schema mapping drift to resolve

The current Drizzle mapping has several index-name differences from the live database:

| Table | Live index/constraint name | Drizzle mapping name |
|---|---|---|
| content_translations | `content_translations_content_id_locale_key` | `content_translations_content_locale_unique` |
| media_assets | `media_assets_storage_provider_storage_key_key` | `media_assets_provider_key_unique` |
| taxonomy_terms | `taxonomy_terms_taxonomy_slug_key` | `taxonomy_terms_taxonomy_slug_unique` |
| content_revisions | `content_revisions_content_id_version_key` | `content_revisions_content_version_unique` |

The live database has CHECK constraints on content types, status, visibility, payload object shape, positive versions, locale, translation status, media provider/status/visibility and other fields. The Drizzle mapping does not currently represent every live CHECK constraint. This is schema-fidelity drift, not evidence that the existing database is broken.

The worker also accesses `admin_login_attempts` and `owner_setup_tokens` with raw SQL; those tables are not currently represented in the Drizzle schema. They should be documented or mapped explicitly before schema-generation/migration workflows are introduced.

## 5. Required safe follow-up

1. Align Drizzle constraint/index names with the live database.
2. Add matching Drizzle CHECK declarations for constraints already present, after verifying the exact SQL expressions.
3. Decide whether the two raw-SQL tables should be represented in Drizzle.
4. Generate and inspect a schema diff against a disposable Neon branch; do not apply it to the development branch automatically.
5. Add compatibility tests for database constraints and payload contracts.
6. Preserve all existing 60 records and their revision/translation relationships.

## 6. Safety record

- Read-only SQL and schema inspection only.
- No INSERT, UPDATE, DELETE, DDL, migration or branch reset.
- No authentication, credential, Vercel setting or provider configuration changes.
- No changes to the protected public `portfolio` branch.
- This report is evidence of a read-only compatibility audit, not a declaration that every administration capability is complete.
