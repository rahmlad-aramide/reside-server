import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import { UserRole } from "../entities/User.ts";
import { ReportCategory } from "../entities/AnonymousReport.ts";
import {
  listNoticesService,
  createNoticeService,
  updateNoticeService,
  deleteNoticeService,
  createReportService,
  listReportsService,
} from "../services/community.service.ts";

const param = (req: Request, key: string): string => req.params[key] as string;

export const listNotices = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listNoticesService(page, limit);
    handleResponse(res, 200, "Notices fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const createNotice = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await createNoticeService(req.user!.id, {
      title: req.body.title as string,
      content: req.body.content as string,
      category: req.body.category as string | undefined,
      propertyId: req.body.propertyId as string | undefined,
      publishedAt: req.body.publishedAt ? new Date(req.body.publishedAt as string) : undefined,
    });
    handleResponse(res, 201, "Notice created", data);
  } catch (err) { next(err); }
};

export const updateNotice = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await updateNoticeService(param(req, "id"), req.user!.id, req.user!.role as UserRole, {
      title: req.body.title as string | undefined,
      content: req.body.content as string | undefined,
      publishedAt: req.body.publishedAt ? new Date(req.body.publishedAt as string) : undefined,
    });
    handleResponse(res, 200, "Notice updated", data);
  } catch (err) { next(err); }
};

export const deleteNotice = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteNoticeService(param(req, "id"), req.user!.id, req.user!.role as UserRole);
    handleResponse(res, 200, "Notice deleted", null);
  } catch (err) { next(err); }
};

export const createReport = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await createReportService({
      description: req.body.description as string,
      category: req.body.category as ReportCategory,
      propertyId: req.body.propertyId as string | undefined,
    });
    handleResponse(res, 201, "Report submitted", data);
  } catch (err) { next(err); }
};

export const listReports = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listReportsService(page, limit);
    handleResponse(res, 200, "Reports fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};
