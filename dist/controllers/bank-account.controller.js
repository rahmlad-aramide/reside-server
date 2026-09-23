import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { listBankAccountsService, addBankAccountService, deleteBankAccountService, setDefaultBankAccountService, } from "../services/bank-account.service.js";
const param = (req, key) => req.params[key];
export const listBankAccounts = async (req, res, next) => {
    try {
        const accounts = await listBankAccountsService(req.user.id);
        handleResponse(res, 200, "Bank accounts fetched", accounts);
    }
    catch (err) {
        next(err);
    }
};
export const addBankAccount = async (req, res, next) => {
    try {
        const account = await addBankAccountService(req.user.id, {
            accountNumber: req.body.accountNumber,
            bankCode: req.body.bankCode,
        });
        handleResponse(res, 201, "Bank account added", account);
    }
    catch (err) {
        next(err);
    }
};
export const deleteBankAccount = async (req, res, next) => {
    try {
        await deleteBankAccountService(param(req, "id"), req.user.id);
        handleResponse(res, 200, "Bank account removed", null);
    }
    catch (err) {
        next(err);
    }
};
export const setDefaultBankAccount = async (req, res, next) => {
    try {
        const account = await setDefaultBankAccountService(param(req, "id"), req.user.id);
        handleResponse(res, 200, "Default bank account updated", account);
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=bank-account.controller.js.map