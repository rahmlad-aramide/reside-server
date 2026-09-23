import {} from "express";
export const handleResponse = (res, status, message, data = null, meta) => {
    res.status(status).json({ status, message, data, ...(meta ? { meta } : {}) });
};
//# sourceMappingURL=response.utils.js.map