import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { UserRole } from "../entities/User.js";
import { createNoticeSchema, updateNoticeSchema, createReportSchema, } from "../validations/comms.validation.js";
import { listNotices, createNotice, updateNotice, deleteNotice, createReport, listReports, } from "../controllers/community.controller.js";
const router = Router();
/**
 * @swagger
 * /community/notices:
 *   get:
 *     summary: List community notices (events, announcements)
 *     tags: [Community]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 20 }
 *     responses:
 *       200:
 *         description: Paginated notices
 */
router.get("/notices", authenticate, listNotices);
/**
 * @swagger
 * /community/notices:
 *   post:
 *     summary: Landlord/admin — post a community notice
 *     tags: [Community]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, content]
 *             properties:
 *               title:
 *                 type: string
 *                 maxLength: 200
 *               content:
 *                 type: string
 *               propertyId:
 *                 type: string
 *                 format: uuid
 *                 description: Optional — scope notice to a specific property
 *               publishedAt:
 *                 type: string
 *                 format: date-time
 *                 description: Defaults to now if omitted
 *     responses:
 *       201:
 *         description: Notice created
 */
router.post("/notices", authenticate, requireRole(UserRole.LANDLORD, UserRole.ADMIN), validate(createNoticeSchema), createNotice);
/**
 * @swagger
 * /community/notices/{id}:
 *   put:
 *     summary: Update a notice (author or admin)
 *     tags: [Community]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title: { type: string }
 *               content: { type: string }
 *               publishedAt: { type: string, format: date-time }
 *     responses:
 *       200:
 *         description: Notice updated
 */
router.put("/notices/:id", authenticate, validate(updateNoticeSchema), updateNotice);
/**
 * @swagger
 * /community/notices/{id}:
 *   delete:
 *     summary: Delete a notice (author or admin)
 *     tags: [Community]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Deleted
 */
router.delete("/notices/:id", authenticate, deleteNotice);
/**
 * @swagger
 * /community/reports:
 *   post:
 *     summary: Submit an anonymous issue report
 *     description: No user ID is stored — the report is fully anonymous.
 *     tags: [Community]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [description, category]
 *             properties:
 *               description:
 *                 type: string
 *                 minLength: 10
 *               category:
 *                 type: string
 *                 enum: [noise, safety, maintenance, fraud, other]
 *               propertyId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       201:
 *         description: Report submitted
 */
router.post("/reports", authenticate, requireRole(UserRole.TENANT), validate(createReportSchema), createReport);
/**
 * @swagger
 * /community/reports:
 *   get:
 *     summary: Admin — list all anonymous reports
 *     tags: [Community]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 20 }
 *     responses:
 *       200:
 *         description: Paginated reports
 */
router.get("/reports", authenticate, requireRole(UserRole.ADMIN), listReports);
export default router;
//# sourceMappingURL=community.route.js.map