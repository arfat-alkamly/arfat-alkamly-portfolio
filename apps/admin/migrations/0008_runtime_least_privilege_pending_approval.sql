-- PENDING APPROVAL — DO NOT APPLY AUTOMATICALLY.
-- Least-privilege grant matrix for the Vercel runtime role.
-- Prepared after a read-only inspection on 2026-12-23 showed broad direct CRUD
-- grants across all public application tables. No database change is made by
-- adding this file to Git; apply only after backup/restore readiness is approved.
--
-- Runtime operations required by apps/admin/src/worker/index.ts:
--   admin_accounts: SELECT
--   admin_login_attempts: SELECT/INSERT/UPDATE/DELETE (persistent lockout)
--   content_items: SELECT/INSERT/UPDATE
--   content_translations: SELECT/INSERT/UPDATE/DELETE (replace translations atomically)
--   content_revisions: SELECT/INSERT (append-only history)
--   audit_events: SELECT/INSERT (append-only audit trail)
-- All other public application tables are currently unused by the Vercel API.

REVOKE ALL PRIVILEGES ON ALL TABLES IN SCHEMA public FROM dipep_admin_vercel_runtime;
REVOKE ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public FROM dipep_admin_vercel_runtime;

GRANT USAGE ON SCHEMA public TO dipep_admin_vercel_runtime;

GRANT SELECT ON TABLE public.admin_accounts TO dipep_admin_vercel_runtime;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.admin_login_attempts TO dipep_admin_vercel_runtime;
GRANT SELECT, INSERT, UPDATE ON TABLE public.content_items TO dipep_admin_vercel_runtime;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.content_translations TO dipep_admin_vercel_runtime;
GRANT SELECT, INSERT ON TABLE public.content_revisions TO dipep_admin_vercel_runtime;
GRANT SELECT, INSERT ON TABLE public.audit_events TO dipep_admin_vercel_runtime;

-- The current setup endpoint uses set_owner_credentials; the older initializer
-- is retained in schema history but is no longer called by the application.
REVOKE EXECUTE ON FUNCTION public.initialize_owner_password(text, text, text)
  FROM dipep_admin_vercel_runtime;
GRANT EXECUTE ON FUNCTION public.owner_setup_token_valid(text)
  TO dipep_admin_vercel_runtime;
GRANT EXECUTE ON FUNCTION public.set_owner_credentials(text, text, text)
  TO dipep_admin_vercel_runtime;
