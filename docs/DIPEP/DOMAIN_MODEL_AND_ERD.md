# DIPEP — Initial Domain Model and Logical ERD

**Status:** initial model implemented · **Date:** 2026-12-19

## Entity catalogue

| Entity | Purpose |
|---|---|
| ContentItem | Canonical record identity, type, slug, ownership, visibility, lifecycle and payload |
| ContentTranslation | Arabic/English title, summary, body and SEO fields |
| ContentRelation | Typed relationship between two content items |
| TaxonomyTerm / ContentTerm | Reusable classifications and content tagging |
| MediaAsset / MediaTranslation / ContentMedia | Stored-file metadata, localized alt text and associations |
| ContentRevision | Recoverable content snapshots |
| AdminAccount | Owner allowlist linked to Neon Auth identity |
| AuditEvent | Security and administrative action history |
| SiteSetting | Governed public/operational settings |

## Invariants

- Stable UUID and globally unique lowercase slug per content item.
- Explicit ownership basis, visibility and lifecycle; visibility is not publication.
- Only PUBLIC + PUBLISHED records may be projected publicly.
- Published records require a publication timestamp and PUBLIC visibility.
- Arabic and English translations are separate and unique per item/locale.
- Exactly one active owner is permitted.
- Sensitive and operational fields are never serialized into public responses.
- Type-specific payload validation is mandatory before writes.
- Media deletion must respect content references; revisions are retained.

## Relationships

```mermaid
erDiagram
 CONTENT_ITEMS ||--o{ CONTENT_TRANSLATIONS : localized_as
 CONTENT_ITEMS ||--o{ CONTENT_REVISIONS : versioned_by
 CONTENT_ITEMS ||--o{ CONTENT_MEDIA : uses
 MEDIA_ASSETS ||--o{ CONTENT_MEDIA : attached_to
 MEDIA_ASSETS ||--o{ MEDIA_TRANSLATIONS : described_by
 CONTENT_ITEMS ||--o{ CONTENT_RELATIONS : source
 CONTENT_ITEMS ||--o{ CONTENT_RELATIONS : target
 CONTENT_ITEMS ||--o{ CONTENT_TERMS : tagged
 TAXONOMY_TERMS ||--o{ CONTENT_TERMS : classifies
 ADMIN_ACCOUNTS ||--o{ AUDIT_EVENTS : performs
```

Physical migration: `apps/admin/migrations/0001_initial.sql`, applied only to Neon development. No content records were imported.