import { Router } from "express";
import crypto from "crypto";
import env from "../config/environment/index.js";
import { handleResponse } from "../utils/response.utils.js";
import { markPaymentSuccess } from "../services/payment.service.js";
import { creditWallet } from "../services/wallet.service.js";
import { AppDataSource } from "../data-source.js";
import { Payment, PaymentStatus, PaymentType } from "../entities/Payment.js";
import { WalletTransaction, WalletTransactionStatus } from "../entities/WalletTransaction.js";
const router = Router();
router.post("/paystack", async (req, res) => {
    const signature = req.headers["x-paystack-signature"];
    const secret = env.PAYSTACK_SECRET_KEY;
    if (!signature || !secret) {
        handleResponse(res, 401, "Unauthorized");
        return;
    }
    const hash = crypto
        .createHmac("sha512", secret)
        .update(req.body)
        .digest("hex");
    if (hash !== signature) {
        handleResponse(res, 401, "Invalid signature");
        return;
    }
    const event = JSON.parse(req.body.toString());
    try {
        if (event.event === "charge.success") {
            const reference = event.data.reference;
            // Check if this is a wallet deposit
            const payment = await AppDataSource.getRepository(Payment).findOne({
                where: { paystackReference: reference },
            });
            if (payment && payment.type === PaymentType.WALLET_DEPOSIT && payment.status === PaymentStatus.PENDING) {
                await creditWallet(payment.tenantId, payment.amount, reference, "Wallet deposit via Paystack");
                await AppDataSource.getRepository(Payment).update(payment.id, {
                    status: PaymentStatus.SUCCESS,
                    paidAt: new Date(),
                });
            }
            else {
                await markPaymentSuccess(reference);
            }
        }
        else if (event.event === "transfer.success") {
            // Mark the pending withdrawal transaction as succeeded
            const wtxRepo = AppDataSource.getRepository(WalletTransaction);
            await wtxRepo.update({ reference: event.data.reference, status: WalletTransactionStatus.PENDING }, { status: WalletTransactionStatus.SUCCESS });
        }
        else if (event.event === "transfer.failed" || event.event === "transfer.reversed") {
            // Mark withdrawal as failed and reverse the wallet debit
            const wtxRepo = AppDataSource.getRepository(WalletTransaction);
            const wtx = await wtxRepo.findOne({
                where: { reference: event.data.reference, status: WalletTransactionStatus.PENDING },
                relations: { wallet: true },
            });
            if (wtx) {
                await wtxRepo.update(wtx.id, { status: WalletTransactionStatus.FAILED });
                // Refund balance
                const { Wallet } = await import("../entities/Wallet.js");
                await AppDataSource.getRepository(Wallet).increment({ id: wtx.walletId }, "balance", wtx.amount);
            }
        }
    }
    catch (err) {
        console.error("Webhook handler error:", err);
    }
    // Always 200 — Paystack retries on non-200
    res.sendStatus(200);
});
export default router;
//# sourceMappingURL=webhooks.route.js.map