import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema.ts";
export function getDatabase(connectionString: string) {
  return drizzle(neon(connectionString), { schema });
}
export function getSql(connectionString: string) {
  return neon(connectionString);
}
