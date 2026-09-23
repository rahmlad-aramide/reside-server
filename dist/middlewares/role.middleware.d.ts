import { type Request, type Response, type NextFunction } from "express";
import { UserRole } from "../entities/User.ts";
export declare const requireRole: (...roles: UserRole[]) => (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=role.middleware.d.ts.map