import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import { DevicePlatform } from "../entities/DeviceToken.ts";
import {
  listNotificationsService,
  markNotificationReadService,
  markAllNotificationsReadService,
  deleteNotificationService,
  registerDeviceTokenService,
  removeDeviceTokenService,
} from "../services/notification.service.ts";

const param = (req: Request, key: string): string => req.params[key] as string;

export const listNotifications = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listNotificationsService(req.user!.id, page, limit);
    handleResponse(res, 200, "Notifications fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const markNotificationRead = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await markNotificationReadService(param(req, "id"), req.user!.id);
    handleResponse(res, 200, "Notification marked read", data);
  } catch (err) { next(err); }
};

export const markAllNotificationsRead = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await markAllNotificationsReadService(req.user!.id);
    handleResponse(res, 200, "All notifications marked read", null);
  } catch (err) { next(err); }
};

export const deleteNotification = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteNotificationService(param(req, "id"), req.user!.id);
    handleResponse(res, 200, "Notification deleted", null);
  } catch (err) { next(err); }
};

export const registerDevice = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await registerDeviceTokenService(req.user!.id, {
      token: req.body.token as string,
      platform: req.body.platform as DevicePlatform,
    });
    handleResponse(res, 201, "Device registered", data);
  } catch (err) { next(err); }
};

export const removeDevice = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await removeDeviceTokenService(req.user!.id, param(req, "token"));
    handleResponse(res, 200, "Device removed", null);
  } catch (err) { next(err); }
};
