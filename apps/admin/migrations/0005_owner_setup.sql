-- One-time owner credential initialization token.
-- The credential itself stays in Neon Auth's managed account table and uses
-- Better Auth's native scrypt password format.
CREATE TABLE IF NOT EXISTS public.owner_setup_tokens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  token_hash char(64) NOT NULL UNIQUE,
  expires_at timestamptz NOT NULL,
  used_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS owner_setup_tokens_single_unused
  ON public.owner_setup_tokens ((true)) WHERE used_at IS NULL;
CREATE INDEX IF NOT EXISTS owner_setup_tokens_expiry_idx
  ON public.owner_setup_tokens (expires_at);

-- Expose only narrow SECURITY DEFINER operations to the runtime role.
CREATE OR REPLACE FUNCTION public.owner_setup_token_valid(p_token_hash text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.owner_setup_tokens
    WHERE token_hash = p_token_hash AND used_at IS NULL AND expires_at > now()
  )
$function$;

CREATE OR REPLACE FUNCTION public.initialize_owner_password(
  p_token_hash text, p_email text, p_password_hash text
)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, neon_auth
AS $function$
DECLARE
  v_token_id uuid;
  v_owner_id uuid;
  v_account_id uuid;
BEGIN
  IF p_token_hash !~ '^[a-f0-9]{64}$'
     OR p_email IS NULL
     OR p_password_hash IS NULL
     OR length(p_password_hash) < 32 THEN
    RETURN 'INVALID_INPUT';
  END IF;

  SELECT id INTO v_token_id
  FROM public.owner_setup_tokens
  WHERE token_hash = p_token_hash AND used_at IS NULL AND expires_at > now()
  FOR UPDATE;

  IF v_token_id IS NULL THEN
    RETURN 'TOKEN_INVALID';
  END IF;

  SELECT u.id INTO v_owner_id
  FROM public.admin_accounts aa
  JOIN neon_auth."user" u ON u.id::text = aa.auth_user_id
  WHERE aa.role = 'owner' AND aa.status = 'active'
    AND lower(aa.email) = lower(p_email)
    AND lower(u.email) = lower(p_email)
  LIMIT 1;

  IF v_owner_id IS NULL THEN
    RETURN 'OWNER_NOT_FOUND';
  END IF;

  UPDATE neon_auth.account
  SET password = p_password_hash, "updatedAt" = now()
  WHERE "userId" = v_owner_id
    AND "providerId" = 'credential'
    AND password IS NULL
  RETURNING id INTO v_account_id;

  IF v_account_id IS NULL THEN
    RETURN 'ALREADY_INITIALIZED';
  END IF;

  UPDATE public.owner_setup_tokens SET used_at = now() WHERE id = v_token_id;
  RETURN 'OK';
END
$function$;

REVOKE ALL ON FUNCTION public.owner_setup_token_valid(text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.initialize_owner_password(text, text, text) FROM PUBLIC;
REVOKE ALL ON public.owner_setup_tokens FROM PUBLIC, dipep_admin_runtime;
GRANT EXECUTE ON FUNCTION public.owner_setup_token_valid(text) TO dipep_admin_runtime;
GRANT EXECUTE ON FUNCTION public.initialize_owner_password(text, text, text) TO dipep_admin_runtime;
