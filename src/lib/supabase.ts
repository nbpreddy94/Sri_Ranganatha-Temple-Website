import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null | undefined;

export const supabaseConfigured = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);

/**
 * Server-only client using the service-role key (bypasses RLS). Never import this from a client
 * component. Returns null when Supabase isn't configured so local dev works out of the box.
 */
export function getSupabase(): SupabaseClient | null {
  if (client !== undefined) return client;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  client = url && key ? createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } }) : null;
  return client;
}

export type DbResult = { ok: true; demo: boolean } | { ok: false; error: string; duplicate?: boolean };

export async function insertRow(table: string, row: Record<string, unknown>): Promise<DbResult> {
  const db = getSupabase();
  if (!db) {
    console.warn(`[supabase] not configured — "${table}" row NOT stored (demo mode)`);
    return { ok: true, demo: true };
  }
  const { error } = await db.from(table).insert(row);
  if (error) {
    console.error(`[supabase] insert into ${table} failed`, error.message);
    return { ok: false, error: error.message, duplicate: error.code === "23505" };
  }
  return { ok: true, demo: false };
}
