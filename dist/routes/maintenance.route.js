import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { UserRole } from "../entities/User.js";
import { createMaintenanceSchema, patchMaintenanceStatusSchema } from "../validations/maintenance.validation.js";
import { createMaintenance, listMaintenance, getMaintenance, patchMaintenanceStatus, } from "../controllers/maintenance.controller.js";
const router = Router();
/**
 * @swagger
 * /maintenance:
 *   post:
 *     summary: Submit a maintenance request
 *     tags: [Maintenance]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [propertyId, category, description]
 *             properties:
 *               propertyId: { type: string, format: uuid }
 *               category:
 *                 type: string
 *                 enum: [plumbing, electrical, structural, appliance, pest_control, hvac, security, other]
 *               description: { type: string, minLength: 10 }
 *               photoUrls:
 *                 type: array
 *                 items: { type: string, format: uri }
 *                 maxItems: 5
 *     responses:
 *       201:
 *         description: Request submitted
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/MaintenanceRequest'
 */
router.post("/", authenticate, requireRole(UserRole.TENANT), validate(createMaintenanceSchema), createMaintenance);
/**
 * @swagger
 * /maintenance:
 *   get:
 *     summary: List maintenance requests (role-aware)
 *     description: Tenants see their own. Landlords see requests on their properties. Admins and agents see all.
 *     tags: [Maintenance]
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
 *         description: Paginated maintenance requests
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
 *                         $ref: '#/components/schemas/MaintenanceRequest'
 */
router.get("/", authenticate, listMaintenance);
/**
 * @swagger
 * /maintenance/{id}:
 *   get:
 *     summary: Get maintenance request detail
 *     tags: [Maintenance]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Maintenance request detail
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/MaintenanceRequest'
 */
router.get("/:id", authenticate, getMaintenance);
/**
 * @swagger
 * /maintenance/{id}/status:
 *   patch:
 *     summary: Landlord/agent/admin — update maintenance request status
 *     description: |
 *       Allowed transitions: `submitted` → `acknowledged` → `in_progress` → `resolved` → `closed`
 *     tags: [Maintenance]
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
 *             required: [status]
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [acknowledged, in_progress, resolved, closed]
 *     responses:
 *       200:
 *         description: Status updated
 */
router.patch("/:id/status", authenticate, validate(patchMaintenanceStatusSchema), patchMaintenanceStatus);
export default router;
//# sourceMappingURL=maintenance.route.js.map