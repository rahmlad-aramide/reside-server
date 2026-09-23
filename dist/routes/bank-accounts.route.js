import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { UserRole } from "../entities/User.js";
import { addBankAccountSchema } from "../validations/payment.validation.js";
import { listBankAccounts, addBankAccount, deleteBankAccount, setDefaultBankAccount, } from "../controllers/bank-account.controller.js";
const router = Router();
/**
 * @swagger
 * /bank-accounts:
 *   get:
 *     summary: List linked bank accounts
 *     tags: [Payments]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Bank accounts (default first)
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
 *                         $ref: '#/components/schemas/BankAccount'
 */
router.get("/", authenticate, requireRole(UserRole.TENANT), listBankAccounts);
/**
 * @swagger
 * /bank-accounts:
 *   post:
 *     summary: Link a new bank account (verified via Paystack)
 *     description: Account number and bank code are verified with Paystack's bank resolution API. A Paystack transfer recipient is created automatically.
 *     tags: [Payments]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [accountNumber, bankCode]
 *             properties:
 *               accountNumber:
 *                 type: string
 *                 pattern: '^\d{10}$'
 *               bankCode:
 *                 type: string
 *     responses:
 *       201:
 *         description: Bank account linked and verified
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/BankAccount'
 *       409:
 *         description: Account already linked
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/", authenticate, requireRole(UserRole.TENANT), validate(addBankAccountSchema), addBankAccount);
/**
 * @swagger
 * /bank-accounts/{id}:
 *   delete:
 *     summary: Unlink a bank account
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
 *         description: Account removed
 *       404:
 *         description: Not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.delete("/:id", authenticate, requireRole(UserRole.TENANT), deleteBankAccount);
/**
 * @swagger
 * /bank-accounts/{id}/default:
 *   patch:
 *     summary: Set a bank account as default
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
router.patch("/:id/default", authenticate, requireRole(UserRole.TENANT), setDefaultBankAccount);
export default router;
//# sourceMappingURL=bank-accounts.route.js.map