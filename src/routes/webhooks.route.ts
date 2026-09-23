import { Router, type Request, type Response } from "express";
import crypto from "crypto";
import env from "../config/environment/index.ts";
import { handleResponse } from "../utils/response.utils.ts";
import { markPaymentSuccess } from "../services/payment.service.ts";
import { creditWallet } from "../services/wallet.service.ts";
import { AppDataSource } from "../data-source.ts";
import { Payment, PaymentStatus, PaymentType } from "../entities/Payment.ts";
import { WalletTransaction, WalletTransactionStatus } from "../entities/WalletTransaction.ts";

const router = Router();

router.post("/paystack", async (req: Request, res: Response) => {
  const signature = req.headers["x-paystack-signature"] as string;
  const secret = env.PAYSTACK_SECRET_KEY;

  if (!signature || !secret) {
    handleResponse(res, 401, "Unauthorized");
    return;
  }

  const hash = crypto
    .createHmac("sha512", secret)
    .update(req.body as Buffer)
    .digest("hex");

  if (hash !== signature) {
    handleResponse(res, 401, "Invalid signature");
    return;
  }

  const event = JSON.parse((req.body as Buffer).toString()) as {
    event: string;
    data: { reference: string; status: string; amount: number };
  };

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
        } as never);
      } else {
        await markPaymentSuccess(reference);
      }
    } else if (event.event === "transfer.success") {
      // Mark the pending withdrawal transaction as succeeded
      const wtxRepo = AppDataSource.getRepository(WalletTransaction);
      await wtxRepo.update(
        { reference: event.data.reference, status: WalletTransactionStatus.PENDING },
        { status: WalletTransactionStatus.SUCCESS } as never,
      );
    } else if (event.event === "transfer.failed" || event.event === "transfer.reversed") {
      // Mark withdrawal as failed and reverse the wallet debit
      const wtxRepo = AppDataSource.getRepository(WalletTransaction);
      const wtx = await wtxRepo.findOne({
        where: { reference: event.data.reference, status: WalletTransactionStatus.PENDING },
        relations: { wallet: true },
      });
      if (wtx) {
        await wtxRepo.update(wtx.id, { status: WalletTransactionStatus.FAILED } as never);
        // Refund balance
        const { Wallet } = await import("../entities/Wallet.ts");
        await AppDataSource.getRepository(Wallet).increment(
          { id: wtx.walletId },
          "balance",
          wtx.amount,
        );
      }
    }
  } catch (err) {
    console.error("Webhook handler error:", err);
  }

  // Always 200 — Paystack retries on non-200
  res.sendStatus(200);
});

export default router;
