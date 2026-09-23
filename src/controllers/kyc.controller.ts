import type { Request, Response } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import {
  getOrCreateKycService,
  getKycStatusService,
  getKycByIdService,
  updatePersonalInfoService,
  updateBusinessInfoService,
  updatePropertyDetailsService,
  addDocumentService,
  submitKycService,
  adminReviewKycService,
  listPendingKycService,
} from "../services/kyc.service.ts";
import { UserRole } from "../entities/User.ts";

export const startKyc = async (req: Request, res: Response) => {
  const { role } = req.body as { role: UserRole };
  const application = await getOrCreateKycService(req.user!.id, role);
  handleResponse(res, 200, "KYC application retrieved", application);
};

export const getKycStatus = async (req: Request, res: Response) => {
  const applications = await getKycStatusService(req.user!.id);
  handleResponse(res, 200, "KYC status retrieved", applications);
};

export const getKycById = async (req: Request, res: Response) => {
  const isAdmin = req.user!.role === UserRole.ADMIN;
  const userId = isAdmin ? undefined : req.user!.id;
  const application = await getKycByIdService(req.params["id"] as string, userId);
  handleResponse(res, 200, "KYC application retrieved", application);
};

export const updatePersonalInfo = async (req: Request, res: Response) => {
  const { nin, role } = req.body as { nin: string; role: UserRole };
  const application = await updatePersonalInfoService(req.user!.id, role, nin);
  handleResponse(res, 200, "Personal info updated", application);
};

export const updateBusinessInfo = async (req: Request, res: Response) => {
  const data = req.body as {
    companyName: string;
    cacNumber: string;
    officeAddress: string;
    numberOfProperties?: number;
  };
  const application = await updateBusinessInfoService(req.user!.id, data);
  handleResponse(res, 200, "Business info updated", application);
};

export const updatePropertyDetails = async (req: Request, res: Response) => {
  const { role, propertyDetails } = req.body as {
    role: UserRole;
    propertyDetails: Record<string, unknown>[];
  };
  const application = await updatePropertyDetailsService(req.user!.id, role, propertyDetails);
  handleResponse(res, 200, "Property details updated", application);
};

export const addDocument = async (req: Request, res: Response) => {
  const { role, type, url, key } = req.body as { role: UserRole; type: string; url: string; key: string };
  const application = await addDocumentService(req.user!.id, role, { type, url, key });
  handleResponse(res, 200, "Document added", application);
};

export const submitKyc = async (req: Request, res: Response) => {
  const { role } = req.body as { role: UserRole };
  const application = await submitKycService(req.user!.id, role);
  handleResponse(res, 200, "KYC application submitted for review", application);
};

export const adminListPendingKyc = async (req: Request, res: Response) => {
  const page = Number(req.query["page"]) || 1;
  const limit = Number(req.query["limit"]) || 20;
  const { items, total } = await listPendingKycService(page, limit);
  handleResponse(res, 200, "Pending KYC applications retrieved", items, { page, limit, total });
};

export const adminReviewKyc = async (req: Request, res: Response) => {
  const data = req.body as { status: "approved" | "rejected" | "info_requested"; rejectionReason?: string; adminNote?: string };
  const application = await adminReviewKycService(req.params["id"] as string, data);
  handleResponse(res, 200, "KYC application reviewed", application);
};
