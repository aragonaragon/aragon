import { supabase, STORAGE_BUCKET } from './supabase';

/**
 * Uploads a file to Supabase Storage and returns the public URL.
 * Throws if Supabase is not configured or upload fails.
 */
export async function uploadImage(file: File): Promise<string> {
  if (!supabase) throw new Error('Supabase غير مُهيَّأ');

  const ext = file.name.split('.').pop() ?? 'jpg';
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(path, file, { cacheControl: '31536000', upsert: false });

  if (error) throw error;

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}
