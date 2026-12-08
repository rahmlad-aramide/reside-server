import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.ts";
import { requireRole } from "../middlewares/role.middleware.ts";
import { UserRole } from "../entities/User.ts";
import {
  listCoOwnershipGroups,
  createCoOwnershipGroup,
  getCoOwnershipGroup,
  updateCoOwnershipGroupStatus,
  listGroupMembers,
  addGroupMember,
  removeGroupMember,
  updateAgreement,
} from "../controllers/co-ownership.controller.ts";

const router = Router();

/**
 * @swagger
 * /co-ownership:
 *   get:
 *     summary: List co-ownership groups the user belongs to
 *     tags: [Co-Ownership]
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
 *         description: Paginated co-ownership groups
 */
router.get("/", authenticate, listCoOwnershipGroups);

/**
 * @swagger
 * /co-ownership:
 *   post:
 *     summary: Create a co-ownership group and join as first member
 *     tags: [Co-Ownership]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [propertyId, name, maxMembers, totalPrice, ownershipPercent, contribution]
 *             properties:
 *               propertyId: { type: string, format: uuid }
 *               name: { type: string }
 *               maxMembers: { type: integer, minimum: 2 }
 *               totalPrice: { type: integer, description: Amount in kobo }
 *               ownershipPercent: { type: number, format: float }
 *               contribution: { type: integer, description: Amount in kobo }
 *     responses:
 *       201:
 *         description: Group created
 */
router.post("/", authenticate, requireRole(UserRole.TENANT), createCoOwnershipGroup);

/**
 * @swagger
 * /co-ownership/{id}:
 *   get:
 *     summary: Get co-ownership group detail
 *     tags: [Co-Ownership]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Group detail
 *       404:
 *         description: Not found
 */
router.get("/:id", authenticate, getCoOwnershipGroup);

/**
 * @swagger
 * /co-ownership/{id}/status:
 *   patch:
 *     summary: Update group status
 *     tags: [Co-Ownership]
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
 *                 enum: [forming, active, dissolved]
 *     responses:
 *       200:
 *         description: Status updated
 */
router.patch("/:id/status", authenticate, updateCoOwnershipGroupStatus);

/**
 * @swagger
 * /co-ownership/{id}/members:
 *   get:
 *     summary: List group members
 *     tags: [Co-Ownership]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Members list
 */
/**
 * @swagger
 * /co-ownership/{id}/agreement:
 *   patch:
 *     summary: Save the co-ownership agreement terms (structure, exit, management)
 *     tags: [Co-Ownership]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses:
 *       200:
 *         description: Agreement saved
 */
router.patch("/:id/agreement", authenticate, updateAgreement);

router.get("/:id/members", authenticate, listGroupMembers);

/**
 * @swagger
 * /co-ownership/{id}/members:
 *   post:
 *     summary: Add a member to the group
 *     tags: [Co-Ownership]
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
 *             required: [userId, ownershipPercent, contribution]
 *             properties:
 *               userId: { type: string, format: uuid }
 *               ownershipPercent: { type: number, format: float }
 *               contribution: { type: integer, description: Amount in kobo }
 *     responses:
 *       201:
 *         description: Member added
 *       400:
 *         description: Group at capacity
 */
router.post("/:id/members", authenticate, addGroupMember);

/**
 * @swagger
 * /co-ownership/{id}/members/{memberId}:
 *   delete:
 *     summary: Remove a member from the group
 *     tags: [Co-Ownership]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: path
 *         name: memberId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Member removed
 */
router.delete("/:id/members/:memberId", authenticate, removeGroupMember);

export default router;
