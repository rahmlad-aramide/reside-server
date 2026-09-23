import {} from "express";
import { verifyAccessToken } from "../utils/jwt.utils.js";
import { handleResponse } from "../utils/response.utils.js";
export const authenticate = (req, res, next) => {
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
    }
    catch {
        handleResponse(res, 401, "Invalid or expired token");
    }
};
//# sourceMappingURL=auth.middleware.js.map