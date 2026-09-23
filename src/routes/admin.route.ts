import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.ts";
import { requireRole } from "../middlewares/role.middleware.ts";
import { validate } from "../middlewares/validate.middleware.ts";
import { UserRole } from "../entities/User.ts";
import {
  moderatePropertySchema,
  createDisputeSchema,
  patchDisputeStatusSchema,
} from "../validations/admin.validation.ts";
import {
  getAnalytics,
  listAdminProperties,
  moderateProperty,
  listDisputes,
  createDispute,
  getDispute,
  patchDisputeStatus,
  refundPayment,
  listAuditLogs,
} from "../controllers/admin.controller.ts";

const router = Router();

/**
 * @swagger
 * /admin/analytics:
 *   get:
 *     summary: Platform-wide analytics snapshot
 *     description: Users by role, property counts by status, application/lease totals, payment revenue.
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Analytics data
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         users:
 *                           type: object
 *                           properties:
 *                             total: { type: integer }
 *                             tenants: { type: integer }
 *                             landlords: { type: integer }
 *                             agents: { type: integer }
 *                         properties:
 *                           type: object
 *                           properties:
 *                             total: { type: integer }
 *                             published: { type: integer }
 *                             pendingReview: { type: integer }
 *                         leases:
 *                           type: object
 *                           properties:
 *                             total: { type: integer }
 *                             active: { type: integer }
 *                         payments:
 *                           type: object
 *                           properties:
 *                             total: { type: integer }
 *                             successful: { type: integer }
 *                             totalRevenue: { type: string, description: "Kobo total" }
 */
router.get("/analytics", authenticate, requireRole(UserRole.ADMIN), getAnalytics);

/**
 * @swagger
 * /admin/properties:
 *   get:
 *     summary: All properties including soft-deleted (admin view)
 *     tags: [Admin]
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
 *         description: Paginated property list with landlord detail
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
 *                         $ref: '#/components/schemas/Property'
 */
router.get("/properties", authenticate, requireRole(UserRole.ADMIN), listAdminProperties);

/**
 * @swagger
 * /admin/properties/{id}/moderate:
 *   patch:
 *     summary: Approve or reject a property listing
 *     description: |
 *       Allowed target statuses: `published` (approve), `draft` (return to landlord), `archived`.
 *       Every moderation action is written to the audit log.
 *     tags: [Admin]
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
 *                 enum: [published, draft, archived]
 *               note:
 *                 type: string
 *                 description: Optional moderation note stored in audit log
 *     responses:
 *       200:
 *         description: Property updated
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Property'
 */
router.patch(
  "/properties/:id/moderate",
  authenticate,
  requireRole(UserRole.ADMIN),
  validate(moderatePropertySchema),
  moderateProperty,
);

/**
 * @swagger
 * /admin/disputes:
 *   get:
 *     summary: List all disputes
 *     tags: [Admin]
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
 *         description: Paginated disputes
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
 *                         $ref: '#/components/schemas/Dispute'
 */
router.get("/disputes", authenticate, requireRole(UserRole.ADMIN), listDisputes);

/**
 * @swagger
 * /admin/disputes:
 *   post:
 *     summary: Open a dispute on behalf of a user
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [raisedById, propertyId, description]
 *             properties:
 *               raisedById: { type: string, format: uuid }
 *               propertyId: { type: string, format: uuid }
 *               leaseId: { type: string, format: uuid }
 *               description: { type: string, minLength: 10 }
 *     responses:
 *       201:
 *         description: Dispute created
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Dispute'
 */
router.post(
  "/disputes",
  authenticate,
  requireRole(UserRole.ADMIN),
  validate(createDisputeSchema),
  createDispute,
);

/**
 * @swagger
 * /admin/disputes/{id}:
 *   get:
 *     summary: Get dispute detail with related property and lease
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Dispute detail
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Dispute'
 */
router.get("/disputes/:id", authenticate, requireRole(UserRole.ADMIN), getDispute);

/**
 * @swagger
 * /admin/disputes/{id}/status:
 *   patch:
 *     summary: Update dispute status
 *     description: |
 *       Allowed transitions: `open` → `under_review` → `resolved` → `closed`
 *       Every transition is written to the audit log.
 *     tags: [Admin]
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
 *                 enum: [under_review, resolved, closed]
 *     responses:
 *       200:
 *         description: Dispute updated
 */
router.patch(
  "/disputes/:id/status",
  authenticate,
  requireRole(UserRole.ADMIN),
  validate(patchDisputeStatusSchema),
  patchDisputeStatus,
);

/**
 * @swagger
 * /admin/payments/{id}/refund:
 *   post:
 *     summary: Mark a successful payment as refunded
 *     description: Sets payment status to `refunded` and writes an audit log entry. Actual Paystack refund transfer must be initiated separately.
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Payment marked as refunded
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Payment'
 *       400:
 *         description: Payment not in success state
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/payments/:id/refund", authenticate, requireRole(UserRole.ADMIN), refundPayment);

/**
 * @swagger
 * /admin/audit-log:
 *   get:
 *     summary: Admin audit log (newest first)
 *     tags: [Admin]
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
 *         description: Paginated audit log entries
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
 *                         $ref: '#/components/schemas/AuditLog'
 */
router.get("/audit-log", authenticate, requireRole(UserRole.ADMIN), listAuditLogs);

export default router;
