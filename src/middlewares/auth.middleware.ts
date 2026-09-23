import { type Request, type Response, type NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt.utils.ts";
import { handleResponse } from "../utils/response.utils.ts";

declare module "express-serve-static-core" {
  interface Request {
    user?: {
      id: string;
      email: string;
      role: string;
    };
  }
}

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    handleResponse(res, 401, "Authentication required");
    return;
  }

  const token = authHeader.slice(7);
  try {
    const payload = verifyAccessToken(token);
    req.user = { id: payload.id, email: payload.email, role: payload.role };
    next();
  } catch {
    handleResponse(res, 401, "Invalid or expired token");
  }
};
