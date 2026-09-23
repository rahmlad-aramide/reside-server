import { type Request, type Response, type NextFunction } from "express";
export declare const listPaymentMethods: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const addPaymentMethod: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deletePaymentMethod: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const setDefaultPaymentMethod: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=payment-method.controller.d.ts.map