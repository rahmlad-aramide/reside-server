import {} from "express";
import { UserRole } from "../entities/User.js";
import { handleResponse } from "../utils/response.utils.js";
export const requireRole = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            handleResponse(res, 401, "Authentication required");
            return;
        }
        if (!roles.includes(req.user.role)) {
            handleResponse(res, 403, "Insufficient permissions");
            return;
        }
        next();
    };
};
//# sourceMappingURL=role.middleware.js.map