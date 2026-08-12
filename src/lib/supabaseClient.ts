import { createClient } from "@supabase/supabase-js";

const rawUrl = (import.meta.env.VITE_SUPABASE_URL as string) || "";
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string) || "";

if (!rawUrl || !supabaseAnonKey) {
  throw new Error(
    "Supabase URL/Anon Key belum diset. Cek file .env — pastikan VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY sudah diisi.",
  );
}

// Clean URL: Remove any accidental /rest/v1 or trailing slashes so @supabase/supabase-js resolves base root URL correctly
const supabaseUrl = rawUrl.trim().replace(/\/rest\/v1\/?$/i, "").replace(/\/+$/, "");

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

