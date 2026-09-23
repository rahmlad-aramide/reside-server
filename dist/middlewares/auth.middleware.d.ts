import { type Request, type Response, type NextFunction } from "express";
declare module "express-serve-static-core" {
    interface Request {
        user?: {
            id: string;
            email: string;
            role: string;
        };
    }
}
export declare const authenticate: (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=auth.middleware.d.ts.map