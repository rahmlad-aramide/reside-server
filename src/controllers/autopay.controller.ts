import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import { AutopayFrequency } from "../entities/Autopay.ts";
import {
  getAutopayService,
  createAutopayService,
  updateAutopayService,
  cancelAutopayService,
} from "../services/autopay.service.ts";

export const getAutopay = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getAutopayService(req.user!.id);
    handleResponse(res, 200, "Autopay settings fetched", data);
  } catch (err) { next(err); }
};

export const createAutopay = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const params: Parameters<typeof createAutopayService>[1] = {
      leaseId: req.body.leaseId as string,
      frequency: req.body.frequency as AutopayFrequency,
      preferredDay: Number(req.body.preferredDay),
      paymentMethodId: req.body.paymentMethodId as string,
    };
    if (req.body.smsReminders !== undefined) params.smsReminders = req.body.smsReminders as boolean;
    const data = await createAutopayService(req.user!.id, params);
    handleResponse(res, 201, "Autopay created", data);
  } catch (err) { next(err); }
};

export const updateAutopay = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const params: Parameters<typeof updateAutopayService>[1] = {};
    if (req.body.frequency !== undefined) params.frequency = req.body.frequency as AutopayFrequency;
    if (req.body.preferredDay !== undefined) params.preferredDay = Number(req.body.preferredDay);
    if (req.body.paymentMethodId !== undefined) params.paymentMethodId = req.body.paymentMethodId as string;
    if (req.body.smsReminders !== undefined) params.smsReminders = req.body.smsReminders as boolean;
    const data = await updateAutopayService(req.user!.id, params);
    handleResponse(res, 200, "Autopay updated", data);
  } catch (err) { next(err); }
};

export const cancelAutopay = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await cancelAutopayService(req.user!.id);
    handleResponse(res, 200, "Autopay cancelled", null);
  } catch (err) { next(err); }
};
