import { createClient } from "@supabase/supabase-js";
import env from "../config/environment/index.js";
const supabase = () => createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
});
export const uploadFile = async (buffer, key, mimeType) => {
    const bucket = env.SUPABASE_STORAGE_BUCKET;
    const { error } = await supabase().storage.from(bucket).upload(key, buffer, {
        contentType: mimeType,
        upsert: false,
    });
    if (error)
        throw Object.assign(new Error(error.message), { statusCode: 500 });
    const { data } = supabase().storage.from(bucket).getPublicUrl(key);
    return { url: data.publicUrl, key, bucket };
};
export const deleteFile = async (key) => {
    const bucket = env.SUPABASE_STORAGE_BUCKET;
    const { error } = await supabase().storage.from(bucket).remove([key]);
    if (error)
        throw Object.assign(new Error(error.message), { statusCode: 500 });
};
//# sourceMappingURL=supabase.utils.js.map