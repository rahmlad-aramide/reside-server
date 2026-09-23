import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { UserRole } from "../entities/User.js";
import { getLandlordDashboard, getLandlordTenants, getTenantPayments, getLandlordPayouts, } from "../controllers/landlord.controller.js";
const router = Router();
/**
 * @swagger
 * /landlord/dashboard:
 *   get:
 *     summary: Landlord dashboard stats
 *     description: Returns total listings, published listings, active leases, active tenant count, and total rent collected.
 *     tags: [Landlord]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard stats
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
 *                         totalListings: { type: integer }
 *                         publishedListings: { type: integer }
 *                         activeLeases: { type: integer }
 *                         activeTenants: { type: integer }
 *                         totalRentCollected:
 *                           type: string
 *                           description: Kobo total (bigint as string)
 */
router.get("/dashboard", authenticate, requireRole(UserRole.LANDLORD), getLandlordDashboard);
/**
 * @swagger
 * /landlord/tenants:
 *   get:
 *     summary: List current tenants across own properties
 *     description: Returns active leases with tenant and property details.
 *     tags: [Landlord]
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
 *         description: Paginated active leases with tenant detail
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
router.get("/tenants", authenticate, requireRole(UserRole.LANDLORD), getLandlordTenants);
/**
 * @swagger
 * /landlord/tenants/{tenantId}/payments:
 *   get:
 *     summary: Payment history for a specific tenant on own properties
 *     tags: [Landlord]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: tenantId
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 20 }
 *     responses:
 *       200:
 *         description: Paginated payment records for the tenant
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
 *                         $ref: '#/components/schemas/Payment'
 *       404:
 *         description: Tenant not found on landlord's properties
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/tenants/:tenantId/payments", authenticate, requireRole(UserRole.LANDLORD), getTenantPayments);
/**
 * @swagger
 * /landlord/payouts:
 *   get:
 *     summary: Payout history (successful rent / fee payments received)
 *     tags: [Landlord]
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
 *         description: Paginated payout records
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
 *                         $ref: '#/components/schemas/Payment'
 */
router.get("/payouts", authenticate, requireRole(UserRole.LANDLORD), getLandlordPayouts);
export default router;
//# sourceMappingURL=landlord.route.js.map