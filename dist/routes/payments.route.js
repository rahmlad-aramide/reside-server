import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { initiatePaymentSchema, verifyPaymentSchema, } from "../validations/payment.validation.js";
import { initiatePayment, verifyPayment, listPayments, getPayment, } from "../controllers/payment.controller.js";
const router = Router();
/**
 * @swagger
 * /payments/initiate:
 *   post:
 *     summary: Initiate a payment via Paystack
 *     description: Returns a Paystack checkout URL. Use `idempotencyKey` to prevent duplicate charges on retry.
 *     tags: [Payments]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [type, amount, idempotencyKey]
 *             properties:
 *               leaseId:
 *                 type: string
 *                 format: uuid
 *               type:
 *                 $ref: '#/components/schemas/PaymentType'
 *               amount:
 *                 type: integer
 *                 description: Amount in kobo (min 100)
 *               idempotencyKey:
 *                 type: string
 *                 maxLength: 64
 *               callbackUrl:
 *                 type: string
 *                 format: uri
 *     responses:
 *       201:
 *         description: Payment initiated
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
 *                         paymentId: { type: string, format: uuid }
 *                         paystackReference: { type: string }
 *                         authorizationUrl: { type: string, format: uri }
 *                         accessCode: { type: string }
 *       409:
 *         description: Payment already completed (idempotency key reused)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/initiate", authenticate, validate(initiatePaymentSchema), initiatePayment);
/**
 * @swagger
 * /payments/verify:
 *   post:
 *     summary: Verify a payment after Paystack redirect
 *     tags: [Payments]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [reference]
 *             properties:
 *               reference:
 *                 type: string
 *     responses:
 *       200:
 *         description: Payment record (updated status)
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Payment'
 */
router.post("/verify", authenticate, validate(verifyPaymentSchema), verifyPayment);
/**
 * @swagger
 * /payments/tax-summary:
 *   get:
 *     summary: Annual tax summary (stub)
 *     tags: [Payments]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: year
 *         schema: { type: integer, example: 2025 }
 *     responses:
 *       501:
 *         description: Not yet implemented
 */
router.get("/tax-summary", authenticate, (_req, res) => {
    res.status(501).json({ status: 501, message: "Tax summary not yet implemented", data: null });
});
/**
 * @swagger
 * /payments:
 *   get:
 *     summary: List payments (role-aware)
 *     description: Tenants see their own. Landlords see payments on their leases. Admins see all.
 *     tags: [Payments]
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
 *         description: Paginated payments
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
router.get("/", authenticate, listPayments);
/**
 * @swagger
 * /payments/{id}:
 *   get:
 *     summary: Get payment detail
 *     tags: [Payments]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Payment detail
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Payment'
 *       404:
 *         description: Not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/:id", authenticate, getPayment);
/**
 * @swagger
 * /payments/{id}/receipt:
 *   get:
 *     summary: Download payment receipt PDF (stub)
 *     tags: [Payments]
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
router.get("/:id/receipt", authenticate, (_req, res) => {
    res.status(501).json({ status: 501, message: "Receipt PDF not yet implemented", data: null });
});
export default router;
//# sourceMappingURL=payments.route.js.map