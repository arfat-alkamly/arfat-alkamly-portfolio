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
  // Skip the proxy's short-lived session-data cookie cache. Fetch a fresh
  // Neon Auth session so its set-auth-jwt response header is applied by the
  // SDK before the session token is used as an API bearer token.
  const { data, error } = await authClient.getSession({
    query: { disableCookieCache: true }
  });
  if (error) throw error;
  const token = data?.session?.token;
  return typeof token === "string" && token.length > 0 ? token : null;
}
