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
  // The session cookie token is an opaque session identifier, not the API JWT.
  // Neon Auth exposes the signed JWT through its dedicated client helper.
  const token = await authClient.getJWTToken();
  return typeof token === "string" && token.length > 0 ? token : null;
}
