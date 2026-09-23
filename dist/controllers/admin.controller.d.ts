import { type Request, type Response, type NextFunction } from "express";
export declare const getAnalytics: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const listAdminProperties: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const moderateProperty: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const listDisputes: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const createDispute: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getDispute: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const patchDisputeStatus: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const refundPayment: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const listAuditLogs: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=admin.controller.d.ts.map