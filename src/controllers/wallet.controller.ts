import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import { ReceiptPreference } from "../entities/Wallet.ts";
import {
  getWalletService,
  depositService,
  verifyDepositService,
  withdrawService,
  listWalletTransactionsService,
  getWalletSettingsService,
  updateWalletSettingsService,
} from "../services/wallet.service.ts";

export const getWallet = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const wallet = await getWalletService(req.user!.id);
    handleResponse(res, 200, "Wallet fetched", wallet);
  } catch (err) {
    next(err);
  }
};

export const deposit = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await depositService(req.user!.id, {
      amount: req.body.amount as number,
      idempotencyKey: req.body.idempotencyKey as string,
      callbackUrl: req.body.callbackUrl as string | undefined,
    });
    handleResponse(res, 201, "Deposit initiated", result);
  } catch (err) {
    next(err);
  }
};

export const verifyDeposit = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payment = await verifyDepositService(req.user!.id, req.body.reference as string);
    handleResponse(res, 200, "Deposit verified", payment);
  } catch (err) {
    next(err);
  }
};

export const withdraw = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await withdrawService(req.user!.id, {
      amount: req.body.amount as number,
      bankAccountId: req.body.bankAccountId as string,
    });
    handleResponse(res, 200, "Withdrawal initiated", null);
  } catch (err) {
    next(err);
  }
};

export const listWalletTransactions = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listWalletTransactionsService(req.user!.id, page, limit);
    handleResponse(res, 200, "Transactions fetched", data, { page, limit, total });
  } catch (err) {
    next(err);
  }
};

export const getWalletSettings = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const settings = await getWalletSettingsService(req.user!.id);
    handleResponse(res, 200, "Settings fetched", settings);
  } catch (err) {
    next(err);
  }
};

export const updateWalletSettings = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const wallet = await updateWalletSettingsService(req.user!.id, {
      autoSaveForRent: req.body.autoSaveForRent as boolean | undefined,
      interestInvestment: req.body.interestInvestment as boolean | undefined,
      lowBalanceAlertThreshold: req.body.lowBalanceAlertThreshold as number | undefined,
      receiptPreference: req.body.receiptPreference as ReceiptPreference | undefined,
    });
    handleResponse(res, 200, "Settings updated", wallet);
  } catch (err) {
    next(err);
  }
};
