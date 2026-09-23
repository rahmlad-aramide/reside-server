import {} from "express";
import { v4 as uuidv4 } from "uuid";
import { handleResponse } from "../utils/response.utils.js";
import { uploadFile } from "../utils/supabase.utils.js";
const ALLOWED_MIME_TYPES = new Set([
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
    "application/pdf",
]);
const MAX_SIZE = 10 * 1024 * 1024; // 10 MB
export const uploadMedia = async (req, res, next) => {
    try {
        if (!req.file) {
            return handleResponse(res, 400, "No file provided", null);
        }
        const { mimetype, buffer, size, originalname } = req.file;
        if (!ALLOWED_MIME_TYPES.has(mimetype)) {
            return handleResponse(res, 400, "File type not allowed. Accepted: JPEG, PNG, WEBP, GIF, PDF", null);
        }
        if (size > MAX_SIZE) {
            return handleResponse(res, 400, "File exceeds 10 MB limit", null);
        }
        const ext = originalname.split(".").pop() ?? "bin";
        const key = `uploads/${uuidv4()}.${ext}`;
        const result = await uploadFile(buffer, key, mimetype);
        handleResponse(res, 200, "File uploaded", {
            url: result.url,
            key: result.key,
            bucket: result.bucket,
            mimeType: mimetype,
            size,
        });
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=media.controller.js.map