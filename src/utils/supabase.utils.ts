import { createClient } from "@supabase/supabase-js";
import { mkdir, writeFile, rm } from "node:fs/promises";
import path from "node:path";
import env from "../config/environment/index.ts";

// Local development without Supabase: store files under ./uploads and serve them at /uploads (see app.ts).
// In production it is opt-in (LOCAL_UPLOADS=true) and needs a persistent volume mounted at /app/uploads.
const useLocalStorage = () => !env.SUPABASE_URL && (env.ENVIRONMENT !== "production" || process.env["LOCAL_UPLOADS"] === "true");
const publicBase = () => (env.ENVIRONMENT === "production" && env.BASE_URL ? env.BASE_URL.replace(/\/$/, "") : `http://localhost:${env.PORT}`);
const localPath = (key: string) => path.resolve(process.cwd(), key);

const supabase = () =>
  createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });

export const uploadFile = async (
  buffer: Buffer,
  key: string,
  mimeType: string,
): Promise<{ url: string; key: string; bucket: string }> => {
  if (useLocalStorage()) {
    const file = localPath(key);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, buffer);
    return { url: `${publicBase()}/${key}`, key, bucket: "local" };
  }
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
  if (useLocalStorage()) return rm(localPath(key), { force: true });
  const bucket = env.SUPABASE_STORAGE_BUCKET;
  const { error } = await supabase().storage.from(bucket).remove([key]);
  if (error) throw Object.assign(new Error(error.message), { statusCode: 500 });
};
