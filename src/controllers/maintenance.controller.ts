import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import { UserRole } from "../entities/User.ts";
import { MaintenanceCategory, MaintenanceStatus } from "../entities/MaintenanceRequest.ts";
import {
  createMaintenanceService,
  listMaintenanceService,
  getMaintenanceService,
  patchMaintenanceStatusService,
} from "../services/maintenance.service.ts";

const param = (req: Request, key: string): string => req.params[key] as string;

export const createMaintenance = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await createMaintenanceService(req.user!.id, {
      propertyId: req.body.propertyId as string,
      category: req.body.category as MaintenanceCategory,
      description: req.body.description as string,
      photoUrls: req.body.photoUrls as string[] | undefined,
    });
    handleResponse(res, 201, "Maintenance request submitted", data);
  } catch (err) { next(err); }
};

export const listMaintenance = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listMaintenanceService(req.user!.id, req.user!.role as UserRole, page, limit);
    handleResponse(res, 200, "Maintenance requests fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const getMaintenance = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getMaintenanceService(param(req, "id"), req.user!.id, req.user!.role as UserRole);
    handleResponse(res, 200, "Maintenance request fetched", data);
  } catch (err) { next(err); }
};

export const patchMaintenanceStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await patchMaintenanceStatusService(
      param(req, "id"), req.user!.id, req.user!.role as UserRole, req.body.status as MaintenanceStatus,
    );
    handleResponse(res, 200, "Status updated", data);
  } catch (err) { next(err); }
};
