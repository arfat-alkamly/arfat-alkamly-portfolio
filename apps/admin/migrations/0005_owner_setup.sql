-- One-time owner credential initialization token. Credentials remain in Neon Auth's
-- managed account table and are hashed with the matching Better Auth implementation.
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
