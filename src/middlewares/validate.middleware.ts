import Joi from "joi";
import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";

type ValidationTarget = "body" | "query" | "params";

export const validate = (schema: Joi.Schema, target: ValidationTarget = "body") => {
  return (req: Request, res: Response, next: NextFunction) => {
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
    // Express 5 exposes req.query as a read-only getter, so assigning to it throws; redefine it instead.
    Object.defineProperty(req, target, { value, writable: true, configurable: true, enumerable: true });
    next();
  };
};
