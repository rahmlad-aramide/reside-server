import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import { PropertyStatus } from "../entities/Property.ts";
import { DisputeStatus } from "../entities/Dispute.ts";
import {
  getAnalyticsService,
  listAdminPropertiesService,
  moderatePropertyService,
  listDisputesService,
  createDisputeService,
  getDisputeService,
  patchDisputeStatusService,
  refundPaymentService,
  listAuditLogsService,
} from "../services/admin.service.ts";

const param = (req: Request, key: string): string => req.params[key] as string;

export const getAnalytics = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getAnalyticsService();
    handleResponse(res, 200, "Analytics fetched", data);
  } catch (err) { next(err); }
};

export const listAdminProperties = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listAdminPropertiesService(page, limit);
    handleResponse(res, 200, "Properties fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const moderateProperty = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await moderatePropertyService(
      req.user!.id,
      param(req, "id"),
      req.body.status as PropertyStatus,
      req.body.note as string | undefined,
    );
    handleResponse(res, 200, "Property moderated", data);
  } catch (err) { next(err); }
};

export const listDisputes = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listDisputesService(page, limit);
    handleResponse(res, 200, "Disputes fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const createDispute = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await createDisputeService(req.user!.id, {
      raisedById: req.body.raisedById as string,
      propertyId: req.body.propertyId as string,
      leaseId: req.body.leaseId as string | undefined,
      description: req.body.description as string,
    });
    handleResponse(res, 201, "Dispute created", data);
  } catch (err) { next(err); }
};

export const getDispute = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getDisputeService(param(req, "id"));
    handleResponse(res, 200, "Dispute fetched", data);
  } catch (err) { next(err); }
};

export const patchDisputeStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await patchDisputeStatusService(
      req.user!.id,
      param(req, "id"),
      req.body.status as DisputeStatus,
    );
    handleResponse(res, 200, "Dispute status updated", data);
  } catch (err) { next(err); }
};

export const refundPayment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await refundPaymentService(req.user!.id, param(req, "id"));
    handleResponse(res, 200, "Payment refunded", data);
  } catch (err) { next(err); }
};

export const listAuditLogs = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listAuditLogsService(page, limit);
    handleResponse(res, 200, "Audit log fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};
