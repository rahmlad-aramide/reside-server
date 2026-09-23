import { type Request, type Response, type NextFunction } from "express";
import {
  getProfileService,
  updateProfileService,
  deleteAccountService,
  getEmploymentService,
  upsertEmploymentService,
  getPublicProfileService,
  listUsersService,
  banUserService,
  verifyUserService,
  adminUpdateUserService,
  adminDeleteUserService,
} from "../services/user.service.ts";
import { handleResponse } from "../utils/response.utils.ts";
import { UserRole } from "../entities/User.ts";

export const getMe = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await getProfileService(req.user!.id);
    handleResponse(res, 200, "Profile fetched", user);
  } catch (error) {
    next(error);
  }
};

export const updateMe = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await updateProfileService(req.user!.id, req.body);
    handleResponse(res, 200, "Profile updated", user);
  } catch (error) {
    next(error);
  }
};

export const deleteMe = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteAccountService(req.user!.id);
    handleResponse(res, 200, "Account deleted");
  } catch (error) {
    next(error);
  }
};

export const getEmployment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const profile = await getEmploymentService(req.user!.id);
    handleResponse(res, 200, "Employment profile fetched", profile);
  } catch (error) {
    next(error);
  }
};

export const updateEmployment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const profile = await upsertEmploymentService(req.user!.id, req.body);
    handleResponse(res, 200, "Employment profile updated", profile);
  } catch (error) {
    next(error);
  }
};

export const getPublicProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await getPublicProfileService(req.params["id"] as string);
    if (!user) {
      handleResponse(res, 404, "User not found");
      return;
    }
    handleResponse(res, 200, "User fetched", user);
  } catch (error) {
    next(error);
  }
};

export const listUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"]) || 1;
    const limit = Number(req.query["limit"]) || 20;
    const role = req.query["role"] as UserRole | undefined;
    const { data, total } = await listUsersService(page, limit, role);
    handleResponse(res, 200, "Users fetched", data, { page, limit, total });
  } catch (error) {
    next(error);
  }
};

export const banUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await banUserService(req.params["id"] as string, true);
    handleResponse(res, 200, "User banned");
  } catch (error) {
    next(error);
  }
};

export const unbanUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await banUserService(req.params["id"] as string, false);
    handleResponse(res, 200, "User unbanned");
  } catch (error) {
    next(error);
  }
};

export const verifyUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await verifyUserService(req.params["id"] as string);
    handleResponse(res, 200, "User verified");
  } catch (error) {
    next(error);
  }
};

export const adminUpdateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await adminUpdateUserService(req.params["id"] as string, req.body);
    handleResponse(res, 200, "User updated", user);
  } catch (error) {
    next(error);
  }
};

export const adminDeleteUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await adminDeleteUserService(req.params["id"] as string);
    handleResponse(res, 200, "User deleted");
  } catch (error) {
    next(error);
  }
};
