import { Router } from "express";
import multer from "multer";
import { authenticate } from "../middlewares/auth.middleware.js";
import { uploadMedia } from "../controllers/media.controller.js";
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });
const router = Router();
/**
 * @swagger
 * /media/upload:
 *   post:
 *     summary: Upload a file to Supabase Storage
 *     description: >
 *       Upload a single file (image or PDF). Returns the public URL and storage key
 *       to use when attaching photos, floor plans, or KYC documents.
 *       Max file size: 10 MB. Accepted types: JPEG, PNG, WEBP, GIF, PDF.
 *     tags: [Media]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [file]
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: File uploaded
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/UploadResult'
 *       400:
 *         description: No file, unsupported type, or file too large
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Not authenticated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/upload", authenticate, upload.single("file"), uploadMedia);
export default router;
//# sourceMappingURL=media.route.js.map