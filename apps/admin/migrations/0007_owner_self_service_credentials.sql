-- Allow the owner to choose the login email and password through a one-time private setup page.
-- Password input is hashed by Better Auth on the server; only the hash reaches this function.
CREATE OR REPLACE FUNCTION public.set_owner_credentials(p_token_hash text, p_email text, p_password_hash text)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, neon_auth
AS $function$
DECLARE
  v_token_id uuid;
  v_owner_id uuid;
  v_auth_user_id uuid;
BEGIN
  IF p_token_hash !~ '^[a-f0-9]{64}$'
     OR p_email IS NULL OR length(trim(p_email)) = 0
     OR p_password_hash IS NULL OR length(p_password_hash) < 32 THEN
    RETURN 'INVALID_INPUT';
  END IF;
  SELECT id INTO v_token_id FROM public.owner_setup_tokens
    WHERE token_hash = p_token_hash AND used_at IS NULL AND expires_at > now() FOR UPDATE;
  IF v_token_id IS NULL THEN RETURN 'TOKEN_INVALID'; END IF;
  SELECT id, auth_user_id INTO v_owner_id, v_auth_user_id
    FROM public.admin_accounts WHERE role='owner' AND status='active' LIMIT 1 FOR UPDATE;
  IF v_owner_id IS NULL THEN RETURN 'OWNER_NOT_FOUND'; END IF;
  IF EXISTS (SELECT 1 FROM neon_auth."user" u
    WHERE lower(u.email)=lower(trim(p_email)) AND u.id::text<>v_auth_user_id) THEN
    RETURN 'EMAIL_TAKEN';
  END IF;
  UPDATE neon_auth."user" SET email=lower(trim(p_email)), "emailVerified"=false, "updatedAt"=now()
    WHERE id::text=v_auth_user_id;
  IF NOT FOUND THEN RETURN 'OWNER_NOT_FOUND'; END IF;
  UPDATE neon_auth.account SET password=p_password_hash, "updatedAt"=now()
    WHERE "userId"::text=v_auth_user_id AND "providerId"='credential';
  IF NOT FOUND THEN RETURN 'CREDENTIAL_ACCOUNT_NOT_FOUND'; END IF;
  UPDATE public.admin_accounts SET email=lower(trim(p_email)), updated_at=now() WHERE id=v_owner_id;
  UPDATE public.owner_setup_tokens SET used_at=now() WHERE id=v_token_id;
  RETURN 'OK';
END
$function$;
REVOKE ALL ON FUNCTION public.set_owner_credentials(text,text,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.set_owner_credentials(text,text,text) TO dipep_admin_vercel_runtime;
