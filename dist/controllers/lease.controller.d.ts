import { type Request, type Response, type NextFunction } from "express";
export declare const listLeases: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getLease: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const patchLeaseStatus: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const createRenewalRequest: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const listRenewalRequests: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const patchRenewalRequest: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=lease.controller.d.ts.map