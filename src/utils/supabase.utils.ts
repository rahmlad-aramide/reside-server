import { createClient } from "@supabase/supabase-js";
import env from "../config/environment/index.ts";

const supabase = () =>
  createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });

export const uploadFile = async (
  buffer: Buffer,
  key: string,
  mimeType: string,
): Promise<{ url: string; key: string; bucket: string }> => {
  const bucket = env.SUPABASE_STORAGE_BUCKET;
  const { error } = await supabase().storage.from(bucket).upload(key, buffer, {
    contentType: mimeType,
    upsert: false,
  });
  if (error) throw Object.assign(new Error(error.message), { statusCode: 500 });

  const { data } = supabase().storage.from(bucket).getPublicUrl(key);
  return { url: data.publicUrl, key, bucket };
};

export const deleteFile = async (key: string): Promise<void> => {
  const bucket = env.SUPABASE_STORAGE_BUCKET;
  const { error } = await supabase().storage.from(bucket).remove([key]);
  if (error) throw Object.assign(new Error(error.message), { statusCode: 500 });
};
