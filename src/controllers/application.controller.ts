import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import { ApplicationStatus } from "../entities/Application.ts";
import { ApplicationDocumentType } from "../entities/ApplicationDocument.ts";
import { UserRole } from "../entities/User.ts";
import {
  createApplicationService,
  listApplicationsService,
  getApplicationService,
  updateApplicationService,
  withdrawApplicationService,
  patchApplicationStatusService,
  addDocumentService,
  listDocumentsService,
  deleteDocumentService,
  getLeaseForApplicationService,
  signLeaseService,
} from "../services/application.service.ts";
import { submitApplicationService } from "../services/application.service.ts";
import { getPropertyApplicationsService } from "../services/lease.service.ts";

const param = (req: Request, key: string): string => req.params[key] as string;

export const createApplication = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const application = await createApplicationService(req.user!.id, {
      propertyId: req.body.propertyId as string,
      unitId: req.body.unitId as string | undefined,
      moveInDate: new Date(req.body.moveInDate as string),
      leaseDurationMonths: req.body.leaseDurationMonths as number,
      reason: req.body.reason as string | undefined,
    });
    handleResponse(res, 201, "Application submitted", application);
  } catch (err) {
    next(err);
  }
};

export const listApplications = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listApplicationsService(
      req.user!.id,
      req.user!.role as UserRole,
      page,
      limit,
    );
    handleResponse(res, 200, "Applications fetched", data, { page, limit, total });
  } catch (err) {
    next(err);
  }
};

export const listAssignedApplications = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listApplicationsService(
      req.user!.id,
      UserRole.AGENT,
      page,
      limit,
    );
    handleResponse(res, 200, "Assigned applications fetched", data, { page, limit, total });
  } catch (err) {
    next(err);
  }
};

export const getApplication = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const application = await getApplicationService(
      param(req, "id"),
      req.user!.id,
      req.user!.role as UserRole,
    );
    handleResponse(res, 200, "Application fetched", application);
  } catch (err) {
    next(err);
  }
};

export const updateApplication = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const application = await updateApplicationService(
      param(req, "id"),
      req.user!.id,
      req.body as never,
    );
    handleResponse(res, 200, "Application updated", application);
  } catch (err) {
    next(err);
  }
};

export const withdrawApplication = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await withdrawApplicationService(param(req, "id"), req.user!.id);
    handleResponse(res, 200, "Application withdrawn", null);
  } catch (err) {
    next(err);
  }
};

export const patchApplicationStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const application = await patchApplicationStatusService(
      param(req, "id"),
      req.user!.id,
      req.user!.role as UserRole,
      req.body.status as ApplicationStatus,
    );
    handleResponse(res, 200, "Application status updated", application);
  } catch (err) {
    next(err);
  }
};

export const sendWelcomePack = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    // Email not yet wired — stub
    handleResponse(res, 200, "Welcome pack sent (stub — email not yet configured)", null);
  } catch (err) {
    next(err);
  }
};

export const addDocument = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const doc = await addDocumentService(param(req, "id"), req.user!.id, {
      type: req.body.type as ApplicationDocumentType,
      url: req.body.url as string,
      key: req.body.key as string,
    });
    handleResponse(res, 200, "Document attached", doc);
  } catch (err) {
    next(err);
  }
};

export const listDocuments = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const docs = await listDocumentsService(
      param(req, "id"),
      req.user!.id,
      req.user!.role as UserRole,
    );
    handleResponse(res, 200, "Documents fetched", docs);
  } catch (err) {
    next(err);
  }
};

export const deleteDocument = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteDocumentService(param(req, "id"), param(req, "docId"), req.user!.id);
    handleResponse(res, 200, "Document deleted", null);
  } catch (err) {
    next(err);
  }
};

export const getLeaseForApplication = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const lease = await getLeaseForApplicationService(
      param(req, "id"),
      req.user!.id,
      req.user!.role as UserRole,
    );
    handleResponse(res, 200, "Lease fetched", lease);
  } catch (err) {
    next(err);
  }
};

export const signLease = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const lease = await signLeaseService(
      param(req, "id"),
      req.user!.id,
      req.body.signedName as string,
      (req.ip ?? req.socket.remoteAddress ?? "unknown"),
      req.get("User-Agent") ?? "unknown",
    );
    handleResponse(res, 200, "Lease signed", lease);
  } catch (err) {
    next(err);
  }
};

export const getPropertyApplicationsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await getPropertyApplicationsService(
      param(req, "id"),
      req.user!.id,
      req.user!.role as UserRole,
      page,
      limit,
    );
    handleResponse(res, 200, "Applications fetched", data, { page, limit, total });
  } catch (err) {
    next(err);
  }
};

export const submitApplication = async (req: Request, res: Response, next: NextFunction) => {
  try {
    handleResponse(res, 200, "Application submitted", await submitApplicationService(param(req, "id"), req.user!.id));
  } catch (err) { next(err); }
};
