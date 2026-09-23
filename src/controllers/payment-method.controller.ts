import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import {
  listPaymentMethodsService,
  addPaymentMethodService,
  deletePaymentMethodService,
  setDefaultPaymentMethodService,
} from "../services/payment-method.service.ts";

const param = (req: Request, key: string): string => req.params[key] as string;

export const listPaymentMethods = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const methods = await listPaymentMethodsService(req.user!.id);
    handleResponse(res, 200, "Payment methods fetched", methods);
  } catch (err) {
    next(err);
  }
};

export const addPaymentMethod = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const method = await addPaymentMethodService(req.user!.id, {
      paystackToken: req.body.paystackToken as string,
      last4: req.body.last4 as string,
      bankName: req.body.bankName as string | undefined,
    });
    handleResponse(res, 201, "Payment method added", method);
  } catch (err) {
    next(err);
  }
};

export const deletePaymentMethod = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deletePaymentMethodService(param(req, "id"), req.user!.id);
    handleResponse(res, 200, "Payment method removed", null);
  } catch (err) {
    next(err);
  }
};

export const setDefaultPaymentMethod = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const method = await setDefaultPaymentMethodService(param(req, "id"), req.user!.id);
    handleResponse(res, 200, "Default payment method updated", method);
  } catch (err) {
    next(err);
  }
};
