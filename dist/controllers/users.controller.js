import {} from "express";
import { getProfileService, updateProfileService, deleteAccountService, getEmploymentService, upsertEmploymentService, getPublicProfileService, listUsersService, banUserService, verifyUserService, adminUpdateUserService, adminDeleteUserService, } from "../services/user.service.js";
import { handleResponse } from "../utils/response.utils.js";
import { UserRole } from "../entities/User.js";
export const getMe = async (req, res, next) => {
    try {
        const user = await getProfileService(req.user.id);
        handleResponse(res, 200, "Profile fetched", user);
    }
    catch (error) {
        next(error);
    }
};
export const updateMe = async (req, res, next) => {
    try {
        const user = await updateProfileService(req.user.id, req.body);
        handleResponse(res, 200, "Profile updated", user);
    }
    catch (error) {
        next(error);
    }
};
export const deleteMe = async (req, res, next) => {
    try {
        await deleteAccountService(req.user.id);
        handleResponse(res, 200, "Account deleted");
    }
    catch (error) {
        next(error);
    }
};
export const getEmployment = async (req, res, next) => {
    try {
        const profile = await getEmploymentService(req.user.id);
        handleResponse(res, 200, "Employment profile fetched", profile);
    }
    catch (error) {
        next(error);
    }
};
export const updateEmployment = async (req, res, next) => {
    try {
        const profile = await upsertEmploymentService(req.user.id, req.body);
        handleResponse(res, 200, "Employment profile updated", profile);
    }
    catch (error) {
        next(error);
    }
};
export const getPublicProfile = async (req, res, next) => {
    try {
        const user = await getPublicProfileService(req.params["id"]);
        if (!user) {
            handleResponse(res, 404, "User not found");
            return;
        }
        handleResponse(res, 200, "User fetched", user);
    }
    catch (error) {
        next(error);
    }
};
export const listUsers = async (req, res, next) => {
    try {
        const page = Number(req.query["page"]) || 1;
        const limit = Number(req.query["limit"]) || 20;
        const role = req.query["role"];
        const { data, total } = await listUsersService(page, limit, role);
        handleResponse(res, 200, "Users fetched", data, { page, limit, total });
    }
    catch (error) {
        next(error);
    }
};
export const banUser = async (req, res, next) => {
    try {
        await banUserService(req.params["id"], true);
        handleResponse(res, 200, "User banned");
    }
    catch (error) {
        next(error);
    }
};
export const unbanUser = async (req, res, next) => {
    try {
        await banUserService(req.params["id"], false);
        handleResponse(res, 200, "User unbanned");
    }
    catch (error) {
        next(error);
    }
};
export const verifyUser = async (req, res, next) => {
    try {
        await verifyUserService(req.params["id"]);
        handleResponse(res, 200, "User verified");
    }
    catch (error) {
        next(error);
    }
};
export const adminUpdateUser = async (req, res, next) => {
    try {
        const user = await adminUpdateUserService(req.params["id"], req.body);
        handleResponse(res, 200, "User updated", user);
    }
    catch (error) {
        next(error);
    }
};
export const adminDeleteUser = async (req, res, next) => {
    try {
        await adminDeleteUserService(req.params["id"]);
        handleResponse(res, 200, "User deleted");
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=users.controller.js.map