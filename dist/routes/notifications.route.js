import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { registerDeviceSchema } from "../validations/comms.validation.js";
import { listNotifications, markNotificationRead, markAllNotificationsRead, deleteNotification, registerDevice, removeDevice, } from "../controllers/notification.controller.js";
const router = Router();
/**
 * @swagger
 * /notifications:
 *   get:
 *     summary: List own notifications (newest first)
 *     tags: [Notifications]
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
 *         description: Paginated notifications
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/PaginatedResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Notification'
 */
router.get("/", authenticate, listNotifications);
/**
 * @swagger
 * /notifications/read-all:
 *   post:
 *     summary: Mark all notifications as read
 *     tags: [Notifications]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: All marked read
 */
router.post("/read-all", authenticate, markAllNotificationsRead);
/**
 * @swagger
 * /notifications/devices:
 *   post:
 *     summary: Register a push notification device token
 *     tags: [Notifications]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [token, platform]
 *             properties:
 *               token:
 *                 type: string
 *               platform:
 *                 type: string
 *                 enum: [ios, android, web]
 *     responses:
 *       201:
 *         description: Device registered (idempotent — returns existing if already registered)
 */
router.post("/devices", authenticate, validate(registerDeviceSchema), registerDevice);
/**
 * @swagger
 * /notifications/devices/{token}:
 *   delete:
 *     summary: Remove a push notification device token (on logout)
 *     tags: [Notifications]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: token
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Device removed
 */
router.delete("/devices/:token", authenticate, removeDevice);
/**
 * @swagger
 * /notifications/{id}/read:
 *   patch:
 *     summary: Mark a single notification as read
 *     tags: [Notifications]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Notification marked read
 */
router.patch("/:id/read", authenticate, markNotificationRead);
/**
 * @swagger
 * /notifications/{id}:
 *   delete:
 *     summary: Delete a notification
 *     tags: [Notifications]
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
router.delete("/:id", authenticate, deleteNotification);
export default router;
//# sourceMappingURL=notifications.route.js.map