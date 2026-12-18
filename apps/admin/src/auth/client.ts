import { createAuthClient } from "@neon/auth";

const authUrl = import.meta.env.VITE_NEON_AUTH_URL;
if (!authUrl) throw new Error("VITE_NEON_AUTH_URL is required.");

export const authClient = createAuthClient(authUrl);

export async function getAdminToken(): Promise<string | null> {
  return authClient.getJWTToken();
}
