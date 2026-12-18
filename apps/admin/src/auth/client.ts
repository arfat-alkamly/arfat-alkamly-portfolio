import { createAuthClient } from "@neon/auth";
import { BetterAuthReactAdapter } from "@neon/auth/react/adapters";

const authUrl = import.meta.env.VITE_NEON_AUTH_URL;
if (!authUrl) throw new Error("VITE_NEON_AUTH_URL is required.");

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
