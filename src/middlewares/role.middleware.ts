import { type Request, type Response, type NextFunction } from "express";
import { UserRole } from "../entities/User.ts";
import { handleResponse } from "../utils/response.utils.ts";

export const requireRole = (...roles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      handleResponse(res, 401, "Authentication required");
      return;
    }
    if (!roles.includes(req.user.role as UserRole)) {
      handleResponse(res, 403, "Insufficient permissions");
      return;
    }
    next();
  };
};
