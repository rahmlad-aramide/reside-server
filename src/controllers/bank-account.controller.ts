import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import {
  listBankAccountsService,
  addBankAccountService,
  deleteBankAccountService,
  setDefaultBankAccountService,
} from "../services/bank-account.service.ts";

const param = (req: Request, key: string): string => req.params[key] as string;

export const listBankAccounts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const accounts = await listBankAccountsService(req.user!.id);
    handleResponse(res, 200, "Bank accounts fetched", accounts);
  } catch (err) {
    next(err);
  }
};

export const addBankAccount = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const account = await addBankAccountService(req.user!.id, {
      accountNumber: req.body.accountNumber as string,
      bankCode: req.body.bankCode as string,
    });
    handleResponse(res, 201, "Bank account added", account);
  } catch (err) {
    next(err);
  }
};

export const deleteBankAccount = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteBankAccountService(param(req, "id"), req.user!.id);
    handleResponse(res, 200, "Bank account removed", null);
  } catch (err) {
    next(err);
  }
};

export const setDefaultBankAccount = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const account = await setDefaultBankAccountService(param(req, "id"), req.user!.id);
    handleResponse(res, 200, "Default bank account updated", account);
  } catch (err) {
    next(err);
  }
};
