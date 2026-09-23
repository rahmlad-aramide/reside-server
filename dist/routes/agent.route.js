import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { UserRole } from "../entities/User.js";
import Joi from "joi";
import { getAgentDashboard, listAgentAssignments, assignSelfToApplication, listAgentCommissions, getAgentCommissionSummary, } from "../controllers/agent.controller.js";
const router = Router();
const assignSchema = Joi.object({
    applicationId: Joi.string().uuid().required(),
});
/**
 * @swagger
 * /agent/dashboard:
 *   get:
 *     summary: Agent dashboard stats
 *     description: Returns total assigned applications, open applications, and commission totals.
 *     tags: [Agent]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Agent dashboard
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
 *                         totalAssigned: { type: integer }
 *                         openApplications: { type: integer }
 *                         commissions:
 *                           type: object
 *                           properties:
 *                             pending: { type: integer }
 *                             paid: { type: integer }
 *                             pendingAmount: { type: string, description: Kobo }
 *                             paidAmount: { type: string, description: Kobo }
 */
router.get("/dashboard", authenticate, requireRole(UserRole.AGENT), getAgentDashboard);
/**
 * @swagger
 * /agent/assignments:
 *   get:
 *     summary: List assigned client applications
 *     tags: [Agent]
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
 *         description: Paginated agent assignments
 */
router.get("/assignments", authenticate, requireRole(UserRole.AGENT), listAgentAssignments);
/**
 * @swagger
 * /agent/assignments:
 *   post:
 *     summary: Assign self to an application
 *     description: Agent picks up an open application. Updates `agentId` on the application.
 *     tags: [Agent]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [applicationId]
 *             properties:
 *               applicationId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       201:
 *         description: Assignment created
 *       400:
 *         description: Application already closed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       409:
 *         description: Already assigned to this application
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/assignments", authenticate, requireRole(UserRole.AGENT), validate(assignSchema), assignSelfToApplication);
/**
 * @swagger
 * /agent/commissions:
 *   get:
 *     summary: List commission records
 *     tags: [Agent]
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
 *         description: Paginated commission records with lease detail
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
 *                         $ref: '#/components/schemas/Commission'
 */
router.get("/commissions", authenticate, requireRole(UserRole.AGENT), listAgentCommissions);
/**
 * @swagger
 * /agent/commissions/summary:
 *   get:
 *     summary: Commission totals grouped by status
 *     tags: [Agent]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Commission summary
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
 *                         pending:
 *                           type: object
 *                           properties:
 *                             count: { type: integer }
 *                             total: { type: string, description: Kobo }
 *                         paid:
 *                           type: object
 *                           properties:
 *                             count: { type: integer }
 *                             total: { type: string, description: Kobo }
 */
router.get("/commissions/summary", authenticate, requireRole(UserRole.AGENT), getAgentCommissionSummary);
export default router;
//# sourceMappingURL=agent.route.js.map