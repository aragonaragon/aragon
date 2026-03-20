import { createClient, SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

// If env vars are missing, return null — useStore falls back to localStorage
export const supabase: SupabaseClient | null =
  url && key ? createClient(url, key) : null;

export const STORAGE_BUCKET = 'covers';
