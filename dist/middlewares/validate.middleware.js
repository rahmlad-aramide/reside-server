import Joi from "joi";
import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
export const validate = (schema, target = "body") => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req[target], {
            abortEarly: false,
            stripUnknown: true,
        });
        if (error) {
            const errors = error.details.map((d) => ({
                field: d.path.join("."),
                message: d.message,
            }));
            handleResponse(res, 422, "Validation failed", errors);
            return;
        }
        req[target] = value;
        next();
    };
};
//# sourceMappingURL=validate.middleware.js.map