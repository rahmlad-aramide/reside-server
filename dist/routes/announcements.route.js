import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { UserRole } from "../entities/User.js";
import { listAnnouncements, getAnnouncement, createAnnouncement, updateAnnouncement, deleteAnnouncement, sendAnnouncement, } from "../controllers/announcement.controller.js";
const router = Router();
/**
 * @swagger
 * /announcements:
 *   get:
 *     summary: List all announcements
 *     tags: [Announcements]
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
 *         description: Paginated announcements
 */
router.get("/", authenticate, listAnnouncements);
/**
 * @swagger
 * /announcements/{id}:
 *   get:
 *     summary: Get announcement detail
 *     tags: [Announcements]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Announcement detail
 *       404:
 *         description: Not found
 */
router.get("/:id", authenticate, getAnnouncement);
/**
 * @swagger
 * /announcements:
 *   post:
 *     summary: Create an announcement
 *     tags: [Announcements]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, body]
 *             properties:
 *               title: { type: string }
 *               body: { type: string }
 *               audience:
 *                 type: string
 *                 enum: [all_tenants, property_tenants, specific_unit]
 *               propertyId: { type: string, format: uuid }
 *               unitId: { type: string, format: uuid }
 *               scheduledAt: { type: string, format: date-time }
 *     responses:
 *       201:
 *         description: Announcement created
 */
router.post("/", authenticate, requireRole(UserRole.LANDLORD, UserRole.ADMIN), createAnnouncement);
/**
 * @swagger
 * /announcements/{id}:
 *   put:
 *     summary: Update an announcement (before sending)
 *     tags: [Announcements]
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
 *               body: { type: string }
 *               scheduledAt: { type: string, format: date-time }
 *     responses:
 *       200:
 *         description: Announcement updated
 *       400:
 *         description: Cannot edit a sent announcement
 */
router.put("/:id", authenticate, requireRole(UserRole.LANDLORD, UserRole.ADMIN), updateAnnouncement);
/**
 * @swagger
 * /announcements/{id}:
 *   delete:
 *     summary: Delete an announcement
 *     tags: [Announcements]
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
router.delete("/:id", authenticate, requireRole(UserRole.LANDLORD, UserRole.ADMIN), deleteAnnouncement);
/**
 * @swagger
 * /announcements/{id}/send:
 *   post:
 *     summary: Mark announcement as sent
 *     tags: [Announcements]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Announcement sent
 *       400:
 *         description: Already sent
 */
router.post("/:id/send", authenticate, requireRole(UserRole.LANDLORD, UserRole.ADMIN), sendAnnouncement);
export default router;
//# sourceMappingURL=announcements.route.js.map