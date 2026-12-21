-- Grant the actual Vercel runtime role access to the owner setup routines.
-- Keep the token table inaccessible directly; the runtime uses SECURITY DEFINER functions.
REVOKE ALL ON TABLE public.owner_setup_tokens FROM dipep_admin_vercel_runtime;
GRANT EXECUTE ON FUNCTION public.owner_setup_token_valid(text) TO dipep_admin_vercel_runtime;
GRANT EXECUTE ON FUNCTION public.initialize_owner_password(text, text, text) TO dipep_admin_vercel_runtime;
