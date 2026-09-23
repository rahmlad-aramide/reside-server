import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { UserRole } from "../entities/User.js";
import { addPaymentMethodSchema } from "../validations/payment.validation.js";
import { listPaymentMethods, addPaymentMethod, deletePaymentMethod, setDefaultPaymentMethod, } from "../controllers/payment-method.controller.js";
const router = Router();
/**
 * @swagger
 * /payment-methods:
 *   get:
 *     summary: List saved payment methods
 *     tags: [Payments]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Payment methods (default first)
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
 *                         $ref: '#/components/schemas/PaymentMethod'
 */
router.get("/", authenticate, requireRole(UserRole.TENANT), listPaymentMethods);
/**
 * @swagger
 * /payment-methods:
 *   post:
 *     summary: Add a tokenised card from Paystack
 *     tags: [Payments]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [paystackToken, last4]
 *             properties:
 *               paystackToken:
 *                 type: string
 *               last4:
 *                 type: string
 *                 minLength: 4
 *                 maxLength: 4
 *               bankName:
 *                 type: string
 *     responses:
 *       201:
 *         description: Payment method added
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/PaymentMethod'
 */
router.post("/", authenticate, requireRole(UserRole.TENANT), validate(addPaymentMethodSchema), addPaymentMethod);
/**
 * @swagger
 * /payment-methods/{id}:
 *   delete:
 *     summary: Remove a payment method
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
 *         description: Removed
 */
router.delete("/:id", authenticate, requireRole(UserRole.TENANT), deletePaymentMethod);
/**
 * @swagger
 * /payment-methods/{id}/default:
 *   patch:
 *     summary: Set payment method as default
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
 *         description: Default updated
 */
router.patch("/:id/default", authenticate, requireRole(UserRole.TENANT), setDefaultPaymentMethod);
export default router;
//# sourceMappingURL=payment-methods.route.js.map