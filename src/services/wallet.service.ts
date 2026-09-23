import { AppDataSource } from "../data-source.ts";
import { Wallet, ReceiptPreference } from "../entities/Wallet.ts";
import { WalletTransaction, WalletTransactionType, WalletTransactionStatus } from "../entities/WalletTransaction.ts";
import { Payment, PaymentStatus, PaymentType } from "../entities/Payment.ts";
import { BankAccount } from "../entities/BankAccount.ts";
import { User } from "../entities/User.ts";
import { initiateTransaction, verifyTransaction, initiateTransfer } from "../utils/paystack.utils.ts";
import { v4 as uuidv4 } from "uuid";

const walletRepo = () => AppDataSource.getRepository(Wallet);
const txRepo = () => AppDataSource.getRepository(WalletTransaction);
const payRepo = () => AppDataSource.getRepository(Payment);
const bankRepo = () => AppDataSource.getRepository(BankAccount);

export const getOrCreateWallet = async (userId: string): Promise<Wallet> => {
  let wallet = await walletRepo().findOne({ where: { userId } });
  if (!wallet) {
    wallet = walletRepo().create({ userId, balance: 0, totalDeposited: 0, totalSpent: 0 } as never) as unknown as Wallet;
    await walletRepo().save(wallet);
  }
  return wallet;
};

export const getWalletService = async (userId: string) => {
  return getOrCreateWallet(userId);
};

export const depositService = async (
  userId: string,
  params: { amount: number; idempotencyKey: string; callbackUrl?: string | undefined },
) => {
  // Idempotency check
  const existing = await payRepo().findOne({
    where: { tenantId: userId, idempotencyKey: params.idempotencyKey },
  });
  if (existing) {
    if (existing.status === PaymentStatus.SUCCESS) {
      throw Object.assign(new Error("Deposit already completed"), { statusCode: 409 });
    }
    if (existing.paystackReference) {
      return { paymentId: existing.id, paystackReference: existing.paystackReference };
    }
  }

  const user = await AppDataSource.getRepository(User).findOne({ where: { id: userId } });
  if (!user) throw Object.assign(new Error("User not found"), { statusCode: 404 });

  const reference = `wallet_${uuidv4().replace(/-/g, "").slice(0, 18)}`;

  const payment = payRepo().create({
    tenantId: userId,
    type: PaymentType.WALLET_DEPOSIT,
    amount: params.amount,
    status: PaymentStatus.PENDING,
    paystackReference: reference,
    idempotencyKey: params.idempotencyKey,
  } as never) as unknown as Payment;
  await payRepo().save(payment);

  const result = await initiateTransaction({
    email: user.email,
    amount: params.amount,
    reference,
    ...(params.callbackUrl !== undefined && { callback_url: params.callbackUrl }),
    metadata: { paymentId: payment.id, type: PaymentType.WALLET_DEPOSIT },
  });

  return {
    paymentId: payment.id,
    paystackReference: reference,
    authorizationUrl: result.authorization_url,
    accessCode: result.access_code,
  };
};

export const verifyDepositService = async (userId: string, reference: string) => {
  const payment = await payRepo().findOne({ where: { paystackReference: reference } });
  if (!payment) throw Object.assign(new Error("Payment not found"), { statusCode: 404 });
  if (payment.tenantId !== userId) throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  if (payment.status === PaymentStatus.SUCCESS) return payment;

  const result = await verifyTransaction(reference);

  if (result.status === "success") {
    await creditWallet(userId, payment.amount, reference, "Wallet deposit via Paystack");
    await payRepo().update(payment.id, { status: PaymentStatus.SUCCESS, paidAt: new Date() } as never);
  } else if (result.status === "failed") {
    await payRepo().update(payment.id, { status: PaymentStatus.FAILED } as never);
  }

  return payRepo().findOne({ where: { id: payment.id } });
};

export const creditWallet = async (
  userId: string,
  amount: number,
  reference: string,
  description: string,
) => {
  await AppDataSource.transaction(async (manager) => {
    const wallet = await manager
      .getRepository(Wallet)
      .createQueryBuilder("w")
      .where("w.userId = :userId", { userId })
      .setLock("pessimistic_write")
      .getOne();

    if (!wallet) throw new Error("Wallet not found");

    const balanceBefore = Number(wallet.balance);
    const balanceAfter = balanceBefore + amount;

    await manager.getRepository(Wallet).update(wallet.id, {
      balance: balanceAfter,
      totalDeposited: Number(wallet.totalDeposited) + amount,
    } as never);

    await manager.getRepository(WalletTransaction).save(
      manager.getRepository(WalletTransaction).create({
        walletId: wallet.id,
        type: WalletTransactionType.DEPOSIT,
        amount,
        balanceBefore,
        balanceAfter,
        reference,
        status: WalletTransactionStatus.SUCCESS,
        description,
      } as never),
    );
  });
};

export const withdrawService = async (
  userId: string,
  params: { amount: number; bankAccountId: string },
) => {
  const bank = await bankRepo().findOne({
    where: { id: params.bankAccountId, userId },
  });
  if (!bank || !bank.isVerified) {
    throw Object.assign(new Error("Bank account not found or not verified"), { statusCode: 404 });
  }
  if (!bank.paystackRecipientCode) {
    throw Object.assign(new Error("Bank account has no recipient code"), { statusCode: 400 });
  }

  await AppDataSource.transaction(async (manager) => {
    const wallet = await manager
      .getRepository(Wallet)
      .createQueryBuilder("w")
      .where("w.userId = :userId", { userId })
      .setLock("pessimistic_write")
      .getOne();

    if (!wallet) throw Object.assign(new Error("Wallet not found"), { statusCode: 404 });

    const balance = Number(wallet.balance);
    if (balance < params.amount) {
      throw Object.assign(new Error("Insufficient wallet balance"), { statusCode: 400 });
    }

    const balanceBefore = balance;
    const balanceAfter = balance - params.amount;
    const reference = `wd_${uuidv4().replace(/-/g, "").slice(0, 18)}`;

    await manager.getRepository(Wallet).update(wallet.id, {
      balance: balanceAfter,
      totalSpent: Number(wallet.totalSpent) + params.amount,
    } as never);

    await manager.getRepository(WalletTransaction).save(
      manager.getRepository(WalletTransaction).create({
        walletId: wallet.id,
        type: WalletTransactionType.WITHDRAWAL,
        amount: params.amount,
        balanceBefore,
        balanceAfter,
        reference,
        status: WalletTransactionStatus.PENDING,
        description: `Withdrawal to ${bank.bankName} ${bank.accountNumber}`,
      } as never),
    );

    await initiateTransfer({
      source: "balance",
      amount: params.amount,
      recipient: bank.paystackRecipientCode,
      reference,
      reason: "Wallet withdrawal",
    });
  });
};

export const listWalletTransactionsService = async (
  userId: string,
  page: number,
  limit: number,
) => {
  const wallet = await walletRepo().findOne({ where: { userId } });
  if (!wallet) return { data: [], total: 0 };

  const [data, total] = await txRepo().findAndCount({
    where: { walletId: wallet.id },
    order: { createdAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
  });
  return { data, total };
};

export const getWalletSettingsService = async (userId: string) => {
  const wallet = await getOrCreateWallet(userId);
  return {
    autoSaveForRent: wallet.autoSaveForRent,
    interestInvestment: wallet.interestInvestment,
    lowBalanceAlertThreshold: wallet.lowBalanceAlertThreshold,
    receiptPreference: wallet.receiptPreference,
  };
};

export const updateWalletSettingsService = async (
  userId: string,
  data: {
    autoSaveForRent?: boolean | undefined;
    interestInvestment?: boolean | undefined;
    lowBalanceAlertThreshold?: number | undefined;
    receiptPreference?: ReceiptPreference | undefined;
  },
) => {
  const wallet = await getOrCreateWallet(userId);
  const update: Record<string, unknown> = {};
  if (data.autoSaveForRent !== undefined) update["autoSaveForRent"] = data.autoSaveForRent;
  if (data.interestInvestment !== undefined) update["interestInvestment"] = data.interestInvestment;
  if (data.lowBalanceAlertThreshold !== undefined) update["lowBalanceAlertThreshold"] = data.lowBalanceAlertThreshold;
  if (data.receiptPreference !== undefined) update["receiptPreference"] = data.receiptPreference;
  await walletRepo().update(wallet.id, update as never);
  return getOrCreateWallet(userId);
};
