import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/**
 * Supabase cloud client (free project).
 * If env vars are missing the app automatically runs in on-device demo mode.
 * The publishable/anon key is safe to ship in the browser because
 * Row Level Security policies in supabase/schema.sql protect every table.
 */
export const supabase = url && key ? createClient(url, key) : null;

export const CLOUD_ENABLED = Boolean(supabase);
