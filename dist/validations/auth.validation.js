import Joi from "joi";
import { UserRole } from "../entities/User.js";
export const registerSchema = Joi.object({
    firstName: Joi.string().min(2).max(50).required(),
    lastName: Joi.string().min(2).max(50).required(),
    email: Joi.string().email().lowercase().required(),
    phone: Joi.string().pattern(/^\+?[0-9]{7,15}$/).optional(),
    password: Joi.string().min(8).required(),
    role: Joi.string()
        .valid(UserRole.TENANT, UserRole.LANDLORD, UserRole.AGENT)
        .default(UserRole.TENANT),
});
export const loginSchema = Joi.object({
    email: Joi.string().email().lowercase().required(),
    password: Joi.string().required(),
});
export const refreshTokenSchema = Joi.object({
    refreshToken: Joi.string().required(),
});
export const verifyEmailSchema = Joi.object({
    token: Joi.string().required(),
});
export const forgotPasswordSchema = Joi.object({
    email: Joi.string().email().lowercase().required(),
});
export const resetPasswordSchema = Joi.object({
    token: Joi.string().required(),
    password: Joi.string().min(8).required(),
});
export const changePasswordSchema = Joi.object({
    currentPassword: Joi.string().required(),
    newPassword: Joi.string().min(8).required(),
});
//# sourceMappingURL=auth.validation.js.map