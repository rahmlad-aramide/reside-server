import { AppDataSource } from "../data-source.ts";
import { Notification } from "../entities/Notification.ts";
import { DeviceToken, DevicePlatform } from "../entities/DeviceToken.ts";

const notifRepo = () => AppDataSource.getRepository(Notification);
const tokenRepo = () => AppDataSource.getRepository(DeviceToken);

export const listNotificationsService = async (userId: string, page: number, limit: number) => {
  const [data, total] = await notifRepo().findAndCount({
    where: { userId },
    order: { createdAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
  });
  return { data, total };
};

export const markNotificationReadService = async (id: string, userId: string) => {
  const notification = await notifRepo().findOne({ where: { id, userId } });
  if (!notification) throw Object.assign(new Error("Notification not found"), { statusCode: 404 });
  if (notification.isRead) return notification;

  await notifRepo().update(id, { isRead: true, readAt: new Date() } as never);
  return notifRepo().findOne({ where: { id } });
};

export const markAllNotificationsReadService = async (userId: string) => {
  await notifRepo().update({ userId, isRead: false }, { isRead: true, readAt: new Date() } as never);
};

export const deleteNotificationService = async (id: string, userId: string) => {
  const notification = await notifRepo().findOne({ where: { id, userId } });
  if (!notification) throw Object.assign(new Error("Notification not found"), { statusCode: 404 });
  await notifRepo().remove(notification);
};

export const registerDeviceTokenService = async (
  userId: string,
  params: { token: string; platform: DevicePlatform },
) => {
  const existing = await tokenRepo().findOne({
    where: { userId, token: params.token },
  });
  if (existing) return existing;

  const device = tokenRepo().create({
    userId,
    token: params.token,
    platform: params.platform,
  } as never) as unknown as DeviceToken;
  return tokenRepo().save(device);
};

export const removeDeviceTokenService = async (userId: string, token: string) => {
  const device = await tokenRepo().findOne({ where: { userId, token } });
  if (!device) throw Object.assign(new Error("Device token not found"), { statusCode: 404 });
  await tokenRepo().remove(device);
};

// Internal helper used by other services to push notifications
export const createNotification = async (params: {
  userId: string;
  type: string;
  title: string;
  body: string;
  data?: Record<string, unknown> | undefined;
}) => {
  const notif = notifRepo().create({
    userId: params.userId,
    type: params.type,
    title: params.title,
    body: params.body,
    isRead: false,
    ...(params.data !== undefined && { data: params.data }),
  } as never) as unknown as Notification;
  return notifRepo().save(notif);
};
