import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import { UserRole } from "../entities/User.ts";
import { PaymentType } from "../entities/Payment.ts";
import {
  initiatePaymentService,
  verifyPaymentService,
  listPaymentsService,
  getPaymentService,
} from "../services/payment.service.ts";

const param = (req: Request, key: string): string => req.params[key] as string;

export const initiatePayment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await initiatePaymentService(req.user!.id, {
      leaseId: req.body.leaseId as string | undefined,
      type: req.body.type as PaymentType,
      amount: req.body.amount as number,
      idempotencyKey: req.body.idempotencyKey as string,
      callbackUrl: req.body.callbackUrl as string | undefined,
    });
    handleResponse(res, 201, "Payment initiated", result);
  } catch (err) {
    next(err);
  }
};

export const verifyPayment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payment = await verifyPaymentService(req.user!.id, req.body.reference as string);
    handleResponse(res, 200, "Payment verified", payment);
  } catch (err) {
    next(err);
  }
};

export const listPayments = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listPaymentsService(
      req.user!.id,
      req.user!.role as UserRole,
      page,
      limit,
    );
    handleResponse(res, 200, "Payments fetched", data, { page, limit, total });
  } catch (err) {
    next(err);
  }
};

export const getPayment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payment = await getPaymentService(param(req, "id"), req.user!.id, req.user!.role as UserRole);
    handleResponse(res, 200, "Payment fetched", payment);
  } catch (err) {
    next(err);
  }
};
