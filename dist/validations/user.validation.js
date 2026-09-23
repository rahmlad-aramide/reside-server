import Joi from "joi";
import { IncomeRange } from "../entities/EmploymentProfile.js";
export const updateProfileSchema = Joi.object({
    firstName: Joi.string().min(2).max(50).optional(),
    lastName: Joi.string().min(2).max(50).optional(),
    phone: Joi.string().pattern(/^\+?[0-9]{7,15}$/).optional(),
    bio: Joi.string().max(500).optional(),
    avatarUrl: Joi.string().uri().optional(),
});
export const updateEmploymentSchema = Joi.object({
    employerName: Joi.string().max(100).optional(),
    jobTitle: Joi.string().max(100).optional(),
    incomeRange: Joi.string().valid(...Object.values(IncomeRange)).optional(),
    workAddress: Joi.string().max(200).optional(),
});
//# sourceMappingURL=user.validation.js.map