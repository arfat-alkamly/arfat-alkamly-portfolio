# DIPEP CMS Public-Site Integration — Status

**State:** Preview implementation in progress. Not approved for production.
**Public-site integration branch:** `feat/dipep-cms-integration-preview`
**Admin branch:** `feat/admin-platform-foundation`
**Production branch:** `portfolio` — unchanged.

## Implemented in the preview branch

- Added a server-only Neon reader in `lib/cms.ts`.
- Public-site Preview uses `DIPEP_CMS_DATABASE_URL`, scoped only to the preview branch `feat/dipep-cms-integration-preview`.
- The connection uses a dedicated Neon role `dipep_public_reader`.
- The role can SELECT only from `public.content_items` and `public.content_translations`; it cannot write content or read admin accounts/audit events.
- The CMS reader selects only records with `status='published'`, `visibility='public'`, and a complete translation for the requested locale.
- Public JSON fields are allowlisted by content type; arbitrary payload/body keys are never returned to the site.
- Database errors fall back to existing static content instead of taking public pages offline.
- Existing static records are preserved as fallback; published CMS records overlay matching slugs and add new records; archived public records are removed from the merged collection.
- Wired projects, credentials, labs, and research into their public listing/detail flows.
- Wired project and credential records into the homepage, sitemap, and `llms.txt`.
- Added a no-store `/api/cms-health` endpoint that returns connection state and published counts only.

## Verification already completed

- Neon reader role privilege check passed: content SELECT allowed; content INSERT denied; admin-account and audit SELECT denied.
- Public-site Preview database health endpoint returned `connected`.
- Admin Preview public-content API returned an empty list, consistent with the current development records being drafts/private.
- Admin Preview build is READY after repairing the unrelated `AboutTabs.tsx` syntax defect.

## Known gaps — do not describe the CMS as fully complete yet

1. The current development database contains no published public records, so a real publish-to-public-page smoke test has not yet been completed.
2. Skills are intentionally not wired yet: the four existing CMS skill-group records contain a different inventory from the current public skills catalogue. Reconcile the canonical source before replacing public skills.
3. Profile, education, experience, products, contributions, publications, organizations, awards, and achievements still need explicit public-page mappings/allowlists where applicable.
4. Site settings are stored by the admin but are not yet consumed by the public site.
5. Media indexing is present; secure upload/storage and signed URL lifecycle remain unimplemented.
6. The public-site integration code after commit `5b7ef6d` has not received a successful Vercel build yet. A later build exposed a missing prop in `CredentialsPageEnglish.tsx`, which was corrected in a subsequent commit. Vercel then rejected further deployment creation because the team reached its free daily deployment API limit (retry after 24 hours). Rebuild and type-check the current branch before any merge.

## Required release gate

- Build and type-check the latest integration branch.
- Verify both Arabic and English published project, credential, lab, and research records.
- Verify edit, archive, and unpublish behavior, including cache refresh.
- Verify the existing static fallback when Neon is unavailable.
- Verify no private fields, draft records, or owner-only content appear publicly.
- Only after successful tests and explicit owner approval may the changes be merged to `portfolio` and production database credentials configured.

**Never connect the public production deployment to the development database.**
