import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { ReceiptPreference } from "../entities/Wallet.js";
import { getWalletService, depositService, verifyDepositService, withdrawService, listWalletTransactionsService, getWalletSettingsService, updateWalletSettingsService, } from "../services/wallet.service.js";
export const getWallet = async (req, res, next) => {
    try {
        const wallet = await getWalletService(req.user.id);
        handleResponse(res, 200, "Wallet fetched", wallet);
    }
    catch (err) {
        next(err);
    }
};
export const deposit = async (req, res, next) => {
    try {
        const result = await depositService(req.user.id, {
            amount: req.body.amount,
            idempotencyKey: req.body.idempotencyKey,
            callbackUrl: req.body.callbackUrl,
        });
        handleResponse(res, 201, "Deposit initiated", result);
    }
    catch (err) {
        next(err);
    }
};
export const verifyDeposit = async (req, res, next) => {
    try {
        const payment = await verifyDepositService(req.user.id, req.body.reference);
        handleResponse(res, 200, "Deposit verified", payment);
    }
    catch (err) {
        next(err);
    }
};
export const withdraw = async (req, res, next) => {
    try {
        await withdrawService(req.user.id, {
            amount: req.body.amount,
            bankAccountId: req.body.bankAccountId,
        });
        handleResponse(res, 200, "Withdrawal initiated", null);
    }
    catch (err) {
        next(err);
    }
};
export const listWalletTransactions = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listWalletTransactionsService(req.user.id, page, limit);
        handleResponse(res, 200, "Transactions fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const getWalletSettings = async (req, res, next) => {
    try {
        const settings = await getWalletSettingsService(req.user.id);
        handleResponse(res, 200, "Settings fetched", settings);
    }
    catch (err) {
        next(err);
    }
};
export const updateWalletSettings = async (req, res, next) => {
    try {
        const wallet = await updateWalletSettingsService(req.user.id, {
            autoSaveForRent: req.body.autoSaveForRent,
            interestInvestment: req.body.interestInvestment,
            lowBalanceAlertThreshold: req.body.lowBalanceAlertThreshold,
            receiptPreference: req.body.receiptPreference,
        });
        handleResponse(res, 200, "Settings updated", wallet);
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=wallet.controller.js.map