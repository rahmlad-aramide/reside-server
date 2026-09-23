import { type Request, type Response, type NextFunction } from "express";
export declare const listNotifications: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const markNotificationRead: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const markAllNotificationsRead: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteNotification: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const registerDevice: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const removeDevice: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=notification.controller.d.ts.map