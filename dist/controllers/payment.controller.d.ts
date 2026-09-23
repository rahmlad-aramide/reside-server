import { type Request, type Response, type NextFunction } from "express";
export declare const initiatePayment: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const verifyPayment: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const listPayments: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getPayment: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=payment.controller.d.ts.map