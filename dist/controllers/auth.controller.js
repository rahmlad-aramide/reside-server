import {} from "express";
import { registerService, loginService, refreshService, logoutService, verifyEmailService, forgotPasswordService, resetPasswordService, changePasswordService, } from "../services/auth.service.js";
import { handleResponse } from "../utils/response.utils.js";
export const register = async (req, res, next) => {
    try {
        const result = await registerService(req.body);
        handleResponse(res, 201, "Registration successful", result);
    }
    catch (error) {
        next(error);
    }
};
export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const result = await loginService(email, password);
        handleResponse(res, 200, "Login successful", result);
    }
    catch (error) {
        next(error);
    }
};
export const refresh = async (req, res, next) => {
    try {
        const { refreshToken } = req.body;
        const tokens = await refreshService(refreshToken);
        handleResponse(res, 200, "Token refreshed", tokens);
    }
    catch (error) {
        next(error);
    }
};
export const logout = async (req, res, next) => {
    try {
        const { refreshToken } = req.body;
        await logoutService(refreshToken);
        handleResponse(res, 200, "Logged out successfully");
    }
    catch (error) {
        next(error);
    }
};
export const verifyEmail = async (req, res, next) => {
    try {
        const { token } = req.body;
        await verifyEmailService(token);
        handleResponse(res, 200, "Email verified successfully");
    }
    catch (error) {
        next(error);
    }
};
export const forgotPassword = async (req, res, next) => {
    try {
        const { email } = req.body;
        await forgotPasswordService(email);
        handleResponse(res, 200, "If that email exists, a password reset link has been sent");
    }
    catch (error) {
        next(error);
    }
};
export const resetPassword = async (req, res, next) => {
    try {
        const { token, password } = req.body;
        await resetPasswordService(token, password);
        handleResponse(res, 200, "Password reset successfully");
    }
    catch (error) {
        next(error);
    }
};
export const changePassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = req.body;
        await changePasswordService(req.user.id, currentPassword, newPassword);
        handleResponse(res, 200, "Password changed successfully");
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=auth.controller.js.map