-- Five failed email/password sign-in attempts lock the same client/email pair for 15 minutes.
CREATE TABLE IF NOT EXISTS public.admin_login_attempts (
  attempt_key char(64) PRIMARY KEY,
  failed_attempts integer NOT NULL DEFAULT 0 CHECK (failed_attempts >= 0),
  window_started_at timestamptz NOT NULL DEFAULT now(),
  locked_until timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS admin_login_attempts_locked_until_idx
  ON public.admin_login_attempts (locked_until)
  WHERE locked_until IS NOT NULL;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.admin_login_attempts TO dipep_admin_runtime;
