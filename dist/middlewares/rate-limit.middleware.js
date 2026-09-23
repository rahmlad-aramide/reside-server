import rateLimit from "express-rate-limit";
export const authRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        status: 429,
        message: "Too many requests, please try again later.",
        data: null,
    },
});
//# sourceMappingURL=rate-limit.middleware.js.map