import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import { LeaseStatus } from "../entities/Lease.ts";
import { RenewalStatus } from "../entities/RenewalRequest.ts";
import { UserRole } from "../entities/User.ts";
import {
  listLeasesService,
  getLeaseService,
  patchLeaseStatusService,
  createRenewalRequestService,
  listRenewalRequestsService,
  patchRenewalRequestService,
} from "../services/lease.service.ts";

const param = (req: Request, key: string): string => req.params[key] as string;

export const listLeases = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listLeasesService(
      req.user!.id,
      req.user!.role as UserRole,
      page,
      limit,
    );
    handleResponse(res, 200, "Leases fetched", data, { page, limit, total });
  } catch (err) {
    next(err);
  }
};

export const getLease = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const lease = await getLeaseService(
      param(req, "id"),
      req.user!.id,
      req.user!.role as UserRole,
    );
    handleResponse(res, 200, "Lease fetched", lease);
  } catch (err) {
    next(err);
  }
};

export const patchLeaseStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const lease = await patchLeaseStatusService(
      param(req, "id"),
      req.user!.id,
      req.user!.role as UserRole,
      req.body.status as LeaseStatus,
    );
    handleResponse(res, 200, "Lease status updated", lease);
  } catch (err) {
    next(err);
  }
};

export const createRenewalRequest = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const renewal = await createRenewalRequestService(
      param(req, "id"),
      req.user!.id,
      req.body.durationMonths as number,
    );
    handleResponse(res, 201, "Renewal request created", renewal);
  } catch (err) {
    next(err);
  }
};

export const listRenewalRequests = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const renewals = await listRenewalRequestsService(
      param(req, "id"),
      req.user!.id,
      req.user!.role as UserRole,
    );
    handleResponse(res, 200, "Renewal requests fetched", renewals);
  } catch (err) {
    next(err);
  }
};

export const patchRenewalRequest = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const renewal = await patchRenewalRequestService(
      param(req, "id"),
      param(req, "reqId"),
      req.user!.id,
      req.user!.role as UserRole,
      req.body.status as RenewalStatus,
    );
    handleResponse(res, 200, "Renewal request updated", renewal);
  } catch (err) {
    next(err);
  }
};
