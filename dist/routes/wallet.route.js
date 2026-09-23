import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { UserRole } from "../entities/User.js";
import { depositSchema, verifyPaymentSchema, withdrawSchema, walletSettingsSchema, } from "../validations/payment.validation.js";
import { getWallet, deposit, verifyDeposit, withdraw, listWalletTransactions, getWalletSettings, updateWalletSettings, } from "../controllers/wallet.controller.js";
const router = Router();
/**
 * @swagger
 * /wallet:
 *   get:
 *     summary: Get wallet balance and totals
 *     tags: [Wallet]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Wallet data
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Wallet'
 */
router.get("/", authenticate, requireRole(UserRole.TENANT), getWallet);
/**
 * @swagger
 * /wallet/deposit:
 *   post:
 *     summary: Initiate a wallet deposit via Paystack
 *     tags: [Wallet]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [amount, idempotencyKey]
 *             properties:
 *               amount:
 *                 type: integer
 *                 description: Amount in kobo (min 10000 = ₦100)
 *               idempotencyKey:
 *                 type: string
 *                 maxLength: 64
 *               callbackUrl:
 *                 type: string
 *                 format: uri
 *     responses:
 *       201:
 *         description: Deposit initiated — follow authorizationUrl to complete payment
 */
router.post("/deposit", authenticate, requireRole(UserRole.TENANT), validate(depositSchema), deposit);
/**
 * @swagger
 * /wallet/deposit/verify:
 *   post:
 *     summary: Verify deposit after Paystack callback
 *     tags: [Wallet]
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
 *         description: Payment record with updated status
 */
router.post("/deposit/verify", authenticate, requireRole(UserRole.TENANT), validate(verifyPaymentSchema), verifyDeposit);
/**
 * @swagger
 * /wallet/withdraw:
 *   post:
 *     summary: Withdraw from wallet to linked bank account
 *     tags: [Wallet]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [amount, bankAccountId]
 *             properties:
 *               amount:
 *                 type: integer
 *                 description: Amount in kobo (min 10000)
 *               bankAccountId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       200:
 *         description: Withdrawal initiated via Paystack transfer
 *       400:
 *         description: Insufficient balance
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/withdraw", authenticate, requireRole(UserRole.TENANT), validate(withdrawSchema), withdraw);
// OTP-confirmed withdrawal — stub (requires SMS/OTP infrastructure)
router.post("/withdraw/:id/confirm", authenticate, requireRole(UserRole.TENANT), (_req, res) => {
    res.status(501).json({ status: 501, message: "OTP confirmation not yet implemented", data: null });
});
/**
 * @swagger
 * /wallet/transactions:
 *   get:
 *     summary: List wallet transactions
 *     tags: [Wallet]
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
 *         description: Paginated wallet transactions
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
 *                         $ref: '#/components/schemas/WalletTransaction'
 */
router.get("/transactions", authenticate, requireRole(UserRole.TENANT), listWalletTransactions);
// CSV export — stub
router.get("/transactions/export", authenticate, requireRole(UserRole.TENANT), (_req, res) => {
    res.status(501).json({ status: 501, message: "CSV export not yet implemented", data: null });
});
/**
 * @swagger
 * /wallet/settings:
 *   get:
 *     summary: Get wallet settings
 *     tags: [Wallet]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Wallet settings
 */
router.get("/settings", authenticate, requireRole(UserRole.TENANT), getWalletSettings);
/**
 * @swagger
 * /wallet/settings:
 *   put:
 *     summary: Update wallet settings
 *     tags: [Wallet]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               autoSaveForRent: { type: boolean }
 *               interestInvestment: { type: boolean }
 *               lowBalanceAlertThreshold: { type: integer, description: "Kobo" }
 *               receiptPreference:
 *                 type: string
 *                 enum: [email, sms, both, none]
 *     responses:
 *       200:
 *         description: Updated wallet settings
 */
router.put("/settings", authenticate, requireRole(UserRole.TENANT), validate(walletSettingsSchema), updateWalletSettings);
export default router;
//# sourceMappingURL=wallet.route.js.map