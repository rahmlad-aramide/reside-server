import {} from "express";
const errorHandling = (err, _req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }
    const statusCode = err.statusCode ?? 500;
    const message = statusCode === 500 ? "Internal Server Error" : err.message;
    if (statusCode === 500) {
        console.error("Unhandled error:", err);
    }
    res.status(statusCode).json({ status: statusCode, message, data: null });
};
export default errorHandling;
//# sourceMappingURL=error-handler.js.map