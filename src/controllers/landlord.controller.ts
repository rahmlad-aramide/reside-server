import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import {
  getLandlordDashboardService,
  getLandlordTenantsService,
  getTenantPaymentsForLandlordService,
  getLandlordPayoutsService,
} from "../services/landlord.service.ts";

const param = (req: Request, key: string): string => req.params[key] as string;

export const getLandlordDashboard = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getLandlordDashboardService(req.user!.id);
    handleResponse(res, 200, "Dashboard fetched", data);
  } catch (err) { next(err); }
};

export const getLandlordTenants = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await getLandlordTenantsService(req.user!.id, page, limit);
    handleResponse(res, 200, "Tenants fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const getTenantPayments = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await getTenantPaymentsForLandlordService(
      req.user!.id, param(req, "tenantId"), page, limit,
    );
    handleResponse(res, 200, "Tenant payments fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const getLandlordPayouts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await getLandlordPayoutsService(req.user!.id, page, limit);
    handleResponse(res, 200, "Payouts fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};
