import { createAuthClient } from "@neon/auth";
import { BetterAuthReactAdapter } from "@neon/auth/react/adapters";

const authUrl = import.meta.env.VITE_NEON_AUTH_URL;

if (!authUrl) {
  throw new Error("VITE_NEON_AUTH_URL is not configured.");
}

// Browser authentication goes directly to the branch-specific Neon Auth endpoint.
export const authClient = createAuthClient(authUrl, {
  adapter: BetterAuthReactAdapter()
});

export async function getAdminToken(): Promise<string | null> {
  const { data, error } = await authClient.getSession();
  if (error) return null;
  return data?.session?.token ?? null;
}
