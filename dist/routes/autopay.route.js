import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { UserRole } from "../entities/User.js";
import { getAutopay, createAutopay, updateAutopay, cancelAutopay } from "../controllers/autopay.controller.js";
const router = Router();
/**
 * @swagger
 * /autopay:
 *   get:
 *     summary: Get current autopay settings
 *     tags: [Autopay]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Active autopay record (null if not set up)
 */
router.get("/", authenticate, requireRole(UserRole.TENANT), getAutopay);
/**
 * @swagger
 * /autopay:
 *   post:
 *     summary: Set up autopay for a lease
 *     tags: [Autopay]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [leaseId, frequency, preferredDay, paymentMethodId]
 *             properties:
 *               leaseId: { type: string, format: uuid }
 *               frequency:
 *                 type: string
 *                 enum: [monthly, quarterly, annually]
 *               preferredDay:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 28
 *               paymentMethodId: { type: string, format: uuid }
 *               smsReminders: { type: boolean, default: true }
 *     responses:
 *       201:
 *         description: Autopay created
 *       409:
 *         description: Autopay already set up for this lease
 */
router.post("/", authenticate, requireRole(UserRole.TENANT), createAutopay);
/**
 * @swagger
 * /autopay:
 *   put:
 *     summary: Update autopay settings
 *     tags: [Autopay]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               frequency: { type: string, enum: [monthly, quarterly, annually] }
 *               preferredDay: { type: integer, minimum: 1, maximum: 28 }
 *               paymentMethodId: { type: string, format: uuid }
 *               smsReminders: { type: boolean }
 *     responses:
 *       200:
 *         description: Autopay updated
 */
router.put("/", authenticate, requireRole(UserRole.TENANT), updateAutopay);
/**
 * @swagger
 * /autopay:
 *   delete:
 *     summary: Cancel autopay
 *     tags: [Autopay]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Autopay cancelled
 */
router.delete("/", authenticate, requireRole(UserRole.TENANT), cancelAutopay);
export default router;
//# sourceMappingURL=autopay.route.js.map