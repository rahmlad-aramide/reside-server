import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { UserRole } from "../entities/User.js";
import { createServiceRequestSchema } from "../validations/tenant-ux.validation.js";
import { listServiceTypes, createServiceRequest, listServiceRequests, getServiceRequest, patchServiceStatus, } from "../controllers/tenant-ux.controller.js";
const router = Router();
/**
 * @swagger
 * /services:
 *   get:
 *     summary: List available on-demand service types
 *     tags: [Tenant UX]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Service types
 */
router.get("/", authenticate, requireRole(UserRole.TENANT), listServiceTypes);
/**
 * @swagger
 * /services/requests:
 *   post:
 *     summary: Submit an on-demand service request
 *     tags: [Tenant UX]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [type, description]
 *             properties:
 *               type:
 *                 type: string
 *                 enum: [key_replacement, plumber, electrician, carpenter, other]
 *               description:
 *                 type: string
 *                 minLength: 5
 *     responses:
 *       201:
 *         description: Service request submitted
 */
router.post("/requests", authenticate, requireRole(UserRole.TENANT), validate(createServiceRequestSchema), createServiceRequest);
/**
 * @swagger
 * /services/requests:
 *   get:
 *     summary: List own service requests
 *     tags: [Tenant UX]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Service requests
 */
router.get("/requests", authenticate, requireRole(UserRole.TENANT), listServiceRequests);
/**
 * @swagger
 * /services/requests/{id}:
 *   get:
 *     summary: Get service request detail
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
 *         description: Service request detail
 */
router.get("/requests/:id", authenticate, getServiceRequest);
/**
 * @swagger
 * /services/requests/{id}/status:
 *   patch:
 *     summary: Admin — update service request status
 *     tags: [Tenant UX]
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
 *                 enum: [assigned, in_progress, completed, cancelled]
 *     responses:
 *       200:
 *         description: Status updated
 */
router.patch("/requests/:id/status", authenticate, requireRole(UserRole.ADMIN), patchServiceStatus);
export default router;
//# sourceMappingURL=services.route.js.map