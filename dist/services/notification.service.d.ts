import { Notification } from "../entities/Notification.ts";
import { DeviceToken, DevicePlatform } from "../entities/DeviceToken.ts";
export declare const listNotificationsService: (userId: string, page: number, limit: number) => Promise<{
    data: Notification[];
    total: number;
}>;
export declare const markNotificationReadService: (id: string, userId: string) => Promise<Notification | null>;
export declare const markAllNotificationsReadService: (userId: string) => Promise<void>;
export declare const deleteNotificationService: (id: string, userId: string) => Promise<void>;
export declare const registerDeviceTokenService: (userId: string, params: {
    token: string;
    platform: DevicePlatform;
}) => Promise<DeviceToken>;
export declare const removeDeviceTokenService: (userId: string, token: string) => Promise<void>;
export declare const createNotification: (params: {
    userId: string;
    type: string;
    title: string;
    body: string;
    data?: Record<string, unknown> | undefined;
}) => Promise<Notification>;
//# sourceMappingURL=notification.service.d.ts.map