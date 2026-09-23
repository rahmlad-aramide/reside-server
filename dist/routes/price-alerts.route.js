import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { UserRole } from "../entities/User.js";
import { createPriceAlertSchema } from "../validations/tenant-ux.validation.js";
import { listPriceAlerts, createPriceAlert, deletePriceAlert } from "../controllers/tenant-ux.controller.js";
const router = Router();
/**
 * @swagger
 * /price-alerts:
 *   get:
 *     summary: List own active price alerts
 *     tags: [Tenant UX]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Active price alerts
 */
router.get("/", authenticate, requireRole(UserRole.TENANT), listPriceAlerts);
/**
 * @swagger
 * /price-alerts:
 *   post:
 *     summary: Create a price alert for a property
 *     tags: [Tenant UX]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [propertyId]
 *             properties:
 *               propertyId: { type: string, format: uuid }
 *               targetPrice:
 *                 type: integer
 *                 description: Notify when price drops to or below this (in kobo). Omit to alert on any price change.
 *     responses:
 *       201:
 *         description: Alert created
 *       409:
 *         description: Alert already exists for this property
 */
router.post("/", authenticate, requireRole(UserRole.TENANT), validate(createPriceAlertSchema), createPriceAlert);
/**
 * @swagger
 * /price-alerts/{id}:
 *   delete:
 *     summary: Remove a price alert
 *     tags: [Tenant UX]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Alert removed
 */
router.delete("/:id", authenticate, requireRole(UserRole.TENANT), deletePriceAlert);
export default router;
//# sourceMappingURL=price-alerts.route.js.map