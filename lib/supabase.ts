// lib/supabase.ts
// SERVER-ONLY. Never import this from client components.
// Uses service role key — never exposed to the browser.
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  throw new Error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. " +
    "Copy .env.local.example to .env.local and fill in the values."
  );
}

export const supabase = createClient(url, key, {
  auth: { persistSession: false },
});
