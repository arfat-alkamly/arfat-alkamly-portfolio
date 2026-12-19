import { createAuthClient } from "@neon/auth";
import { BetterAuthReactAdapter } from "@neon/auth/react/adapters";

// Route browser auth traffic through the same-origin Vercel Function so the
// server-side failed-login lockout cannot be bypassed by the admin UI.
const authUrl = `${window.location.origin}/api/auth`;

export const authClient = createAuthClient(authUrl, {
  adapter: BetterAuthReactAdapter({
    fetchOptions: { credentials: "include" }
  })
});

export async function getAdminToken(): Promise<string | null> {
  const { data, error } = await authClient.getSession();
  if (error) return null;
  return data?.session?.token ?? null;
}
