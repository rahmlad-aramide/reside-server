import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.ts";
import { requireRole } from "../middlewares/role.middleware.ts";
import { validate } from "../middlewares/validate.middleware.ts";
import { UserRole } from "../entities/User.ts";
import {
  listLeases,
  getLease,
  patchLeaseStatus,
  createRenewalRequest,
  listRenewalRequests,
  patchRenewalRequest,
} from "../controllers/lease.controller.ts";
import {
  patchLeaseStatusSchema,
  renewalRequestSchema,
  patchRenewalSchema,
} from "../validations/application.validation.ts";
import {
  getMoveIn,
  createMoveIn,
  getMoveInRooms,
  createMoveInRoom,
  updateMoveInRoom,
  addMoveInRoomPhoto,
  deleteMoveInRoomPhoto,
  getMoveOut,
  createMoveOut,
  patchChecklistItem,
  getMoveOutRooms,
  updateMoveOutRoom,
  addMoveOutRoomPhoto,
  scheduleInspection,
  getRefundEstimate,
  addMoveOutNote,
} from "../controllers/inspection.controller.ts";
import {
  createRoomSchema,
  updateRoomSchema,
  attachRoomPhotoSchema,
  scheduleInspectionSchema,
  moveOutNoteSchema,
  patchChecklistItemSchema,
} from "../validations/inspection.validation.ts";

const router = Router();

/**
 * @swagger
 * /leases:
 *   get:
 *     summary: List leases (role-aware)
 *     description: Tenants see their own. Landlords see leases on their properties. Admins see all.
 *     tags: [Leases]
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
 *         description: Paginated lease list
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
 *                         $ref: '#/components/schemas/Lease'
 */
router.get("/", authenticate, listLeases);

/**
 * @swagger
 * /leases/{id}:
 *   get:
 *     summary: Get a single lease
 *     tags: [Leases]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Lease detail
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Lease'
 *       404:
 *         description: Not found or not accessible
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/:id", authenticate, getLease);

/**
 * @swagger
 * /leases/{id}/download:
 *   get:
 *     summary: Download lease as PDF (stub)
 *     description: PDF generation not yet implemented.
 *     tags: [Leases]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       501:
 *         description: Not yet implemented
 */
router.get("/:id/download", authenticate, (_req, res) => {
  res.status(501).json({ status: 501, message: "PDF generation not yet implemented", data: null });
});

/**
 * @swagger
 * /leases/{id}/status:
 *   patch:
 *     summary: Landlord/admin — update lease status
 *     description: |
 *       **Allowed transitions:**
 *       - `pending_signature` → `active`, `terminated`
 *       - `active` → `expired`, `terminated`, `renewed`
 *       - `renewed` → `expired`, `terminated`
 *     tags: [Leases]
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
 *                 enum: [active, expired, terminated, renewed]
 *     responses:
 *       200:
 *         description: Status updated
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Lease'
 *       400:
 *         description: Invalid transition
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.patch("/:id/status", authenticate, validate(patchLeaseStatusSchema), patchLeaseStatus);

/**
 * @swagger
 * /leases/{id}/renewal-request:
 *   post:
 *     summary: Tenant — request a lease renewal
 *     description: Only one pending renewal per lease. Lease must be `active`.
 *     tags: [Leases]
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
 *             required: [durationMonths]
 *             properties:
 *               durationMonths:
 *                 type: integer
 *                 enum: [6, 12]
 *     responses:
 *       201:
 *         description: Renewal request created
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/RenewalRequest'
 *       409:
 *         description: Renewal already pending
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/:id/renewal-request", authenticate, requireRole(UserRole.TENANT), validate(renewalRequestSchema), createRenewalRequest);

/**
 * @swagger
 * /leases/{id}/renewal-requests:
 *   get:
 *     summary: Landlord/admin — list renewal requests for a lease
 *     tags: [Leases]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Renewal requests (newest first)
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/RenewalRequest'
 */
router.get("/:id/renewal-requests", authenticate, listRenewalRequests);

/**
 * @swagger
 * /leases/{id}/renewal-requests/{reqId}:
 *   patch:
 *     summary: Landlord/admin — approve or reject a renewal request
 *     description: On approval, the lease `endDate` is extended and status becomes `renewed`.
 *     tags: [Leases]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: path
 *         name: reqId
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
 *                 enum: [approved, rejected]
 *     responses:
 *       200:
 *         description: Renewal request updated
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/RenewalRequest'
 */
router.patch("/:id/renewal-requests/:reqId", authenticate, validate(patchRenewalSchema), patchRenewalRequest);

// Move-in inspection
router.get("/:id/move-in", authenticate, getMoveIn);
router.post("/:id/move-in", authenticate, requireRole(UserRole.TENANT), createMoveIn);
router.get("/:id/move-in/rooms", authenticate, getMoveInRooms);
router.post("/:id/move-in/rooms", authenticate, requireRole(UserRole.TENANT), validate(createRoomSchema), createMoveInRoom);
router.patch("/:id/move-in/rooms/:roomId", authenticate, requireRole(UserRole.TENANT), validate(updateRoomSchema), updateMoveInRoom);
router.post("/:id/move-in/rooms/:roomId/photos", authenticate, requireRole(UserRole.TENANT), validate(attachRoomPhotoSchema), addMoveInRoomPhoto);
router.delete("/:id/move-in/rooms/:roomId/photos/:photoId", authenticate, requireRole(UserRole.TENANT), deleteMoveInRoomPhoto);

// Move-out
router.get("/:id/move-out", authenticate, getMoveOut);
router.post("/:id/move-out", authenticate, requireRole(UserRole.TENANT), createMoveOut);
router.patch("/:id/move-out/checklist", authenticate, requireRole(UserRole.TENANT), validate(patchChecklistItemSchema), patchChecklistItem);
router.get("/:id/move-out/rooms", authenticate, getMoveOutRooms);
router.patch("/:id/move-out/rooms/:roomId", authenticate, requireRole(UserRole.TENANT), validate(updateRoomSchema), updateMoveOutRoom);
router.post("/:id/move-out/rooms/:roomId/photos", authenticate, requireRole(UserRole.TENANT), validate(attachRoomPhotoSchema), addMoveOutRoomPhoto);
router.post("/:id/move-out/inspection-schedule", authenticate, requireRole(UserRole.TENANT), validate(scheduleInspectionSchema), scheduleInspection);
router.get("/:id/move-out/refund-estimate", authenticate, getRefundEstimate);
router.post("/:id/move-out/note", authenticate, requireRole(UserRole.TENANT), validate(moveOutNoteSchema), addMoveOutNote);

export default router;
