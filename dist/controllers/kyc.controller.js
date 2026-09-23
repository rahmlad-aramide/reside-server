import { handleResponse } from "../utils/response.utils.js";
import { getOrCreateKycService, getKycStatusService, getKycByIdService, updatePersonalInfoService, updateBusinessInfoService, updatePropertyDetailsService, addDocumentService, submitKycService, adminReviewKycService, listPendingKycService, } from "../services/kyc.service.js";
import { UserRole } from "../entities/User.js";
export const startKyc = async (req, res) => {
    const { role } = req.body;
    const application = await getOrCreateKycService(req.user.id, role);
    handleResponse(res, 200, "KYC application retrieved", application);
};
export const getKycStatus = async (req, res) => {
    const applications = await getKycStatusService(req.user.id);
    handleResponse(res, 200, "KYC status retrieved", applications);
};
export const getKycById = async (req, res) => {
    const isAdmin = req.user.role === UserRole.ADMIN;
    const userId = isAdmin ? undefined : req.user.id;
    const application = await getKycByIdService(req.params["id"], userId);
    handleResponse(res, 200, "KYC application retrieved", application);
};
export const updatePersonalInfo = async (req, res) => {
    const { nin, role } = req.body;
    const application = await updatePersonalInfoService(req.user.id, role, nin);
    handleResponse(res, 200, "Personal info updated", application);
};
export const updateBusinessInfo = async (req, res) => {
    const data = req.body;
    const application = await updateBusinessInfoService(req.user.id, data);
    handleResponse(res, 200, "Business info updated", application);
};
export const updatePropertyDetails = async (req, res) => {
    const { role, propertyDetails } = req.body;
    const application = await updatePropertyDetailsService(req.user.id, role, propertyDetails);
    handleResponse(res, 200, "Property details updated", application);
};
export const addDocument = async (req, res) => {
    const { role, type, url, key } = req.body;
    const application = await addDocumentService(req.user.id, role, { type, url, key });
    handleResponse(res, 200, "Document added", application);
};
export const submitKyc = async (req, res) => {
    const { role } = req.body;
    const application = await submitKycService(req.user.id, role);
    handleResponse(res, 200, "KYC application submitted for review", application);
};
export const adminListPendingKyc = async (req, res) => {
    const page = Number(req.query["page"]) || 1;
    const limit = Number(req.query["limit"]) || 20;
    const { items, total } = await listPendingKycService(page, limit);
    handleResponse(res, 200, "Pending KYC applications retrieved", items, { page, limit, total });
};
export const adminReviewKyc = async (req, res) => {
    const data = req.body;
    const application = await adminReviewKycService(req.params["id"], data);
    handleResponse(res, 200, "KYC application reviewed", application);
};
//# sourceMappingURL=kyc.controller.js.map