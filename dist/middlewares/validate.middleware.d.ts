import Joi from "joi";
import { type Request, type Response, type NextFunction } from "express";
type ValidationTarget = "body" | "query" | "params";
export declare const validate: (schema: Joi.Schema, target?: ValidationTarget) => (req: Request, res: Response, next: NextFunction) => void;
export {};
//# sourceMappingURL=validate.middleware.d.ts.map