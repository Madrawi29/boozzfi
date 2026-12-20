import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

// Vercel functions have a read-only filesystem, so a local SQLite file cannot
// be opened there. When no DATABASE_URL is configured for the environment
// (for example Preview), fall back to an in-memory database that the app
// seeds on demand instead of failing every dashboard/activity request.
const databaseUrl =
  process.env.DATABASE_URL ||
  (process.env.VERCEL ? ":memory:" : "file:./data/b00zz-fi.sqlite");

export const client = createClient({ url: databaseUrl });
export const db = drizzle(client, { schema });
export { schema };
