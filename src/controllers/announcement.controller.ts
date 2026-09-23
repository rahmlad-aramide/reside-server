import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import { AnnouncementAudience } from "../entities/Announcement.ts";
import {
  listAnnouncementsService,
  getAnnouncementService,
  createAnnouncementService,
  updateAnnouncementService,
  deleteAnnouncementService,
  sendAnnouncementService,
} from "../services/announcement.service.ts";

const param = (req: Request, key: string): string => req.params[key] as string;

export const listAnnouncements = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listAnnouncementsService(page, limit);
    handleResponse(res, 200, "Announcements fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const getAnnouncement = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getAnnouncementService(param(req, "id"));
    handleResponse(res, 200, "Announcement fetched", data);
  } catch (err) { next(err); }
};

export const createAnnouncement = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const params: Parameters<typeof createAnnouncementService>[1] = {
      title: req.body.title as string,
      body: req.body.body as string,
    };
    if (req.body.audience !== undefined) params.audience = req.body.audience as AnnouncementAudience;
    if (req.body.propertyId !== undefined) params.propertyId = req.body.propertyId as string;
    if (req.body.unitId !== undefined) params.unitId = req.body.unitId as string;
    if (req.body.scheduledAt !== undefined) params.scheduledAt = new Date(req.body.scheduledAt as string);
    const data = await createAnnouncementService(req.user!.id, params);
    handleResponse(res, 201, "Announcement created", data);
  } catch (err) { next(err); }
};

export const updateAnnouncement = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const params: Parameters<typeof updateAnnouncementService>[2] = {};
    if (req.body.title !== undefined) params.title = req.body.title as string;
    if (req.body.body !== undefined) params.body = req.body.body as string;
    if (req.body.audience !== undefined) params.audience = req.body.audience as AnnouncementAudience;
    if (req.body.scheduledAt !== undefined) params.scheduledAt = new Date(req.body.scheduledAt as string);
    const data = await updateAnnouncementService(req.user!.id, param(req, "id"), params);
    handleResponse(res, 200, "Announcement updated", data);
  } catch (err) { next(err); }
};

export const deleteAnnouncement = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteAnnouncementService(req.user!.id, param(req, "id"));
    handleResponse(res, 200, "Announcement deleted", null);
  } catch (err) { next(err); }
};

export const sendAnnouncement = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await sendAnnouncementService(req.user!.id, param(req, "id"));
    handleResponse(res, 200, "Announcement sent", data);
  } catch (err) { next(err); }
};
