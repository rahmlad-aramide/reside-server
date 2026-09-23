import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { ApplicationStatus } from "../entities/Application.js";
import { ApplicationDocumentType } from "../entities/ApplicationDocument.js";
import { UserRole } from "../entities/User.js";
import { createApplicationService, listApplicationsService, getApplicationService, updateApplicationService, withdrawApplicationService, patchApplicationStatusService, addDocumentService, listDocumentsService, deleteDocumentService, getLeaseForApplicationService, signLeaseService, } from "../services/application.service.js";
import { getPropertyApplicationsService } from "../services/lease.service.js";
const param = (req, key) => req.params[key];
export const createApplication = async (req, res, next) => {
    try {
        const application = await createApplicationService(req.user.id, {
            propertyId: req.body.propertyId,
            unitId: req.body.unitId,
            moveInDate: new Date(req.body.moveInDate),
            leaseDurationMonths: req.body.leaseDurationMonths,
            reason: req.body.reason,
        });
        handleResponse(res, 201, "Application submitted", application);
    }
    catch (err) {
        next(err);
    }
};
export const listApplications = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listApplicationsService(req.user.id, req.user.role, page, limit);
        handleResponse(res, 200, "Applications fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const listAssignedApplications = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listApplicationsService(req.user.id, UserRole.AGENT, page, limit);
        handleResponse(res, 200, "Assigned applications fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const getApplication = async (req, res, next) => {
    try {
        const application = await getApplicationService(param(req, "id"), req.user.id, req.user.role);
        handleResponse(res, 200, "Application fetched", application);
    }
    catch (err) {
        next(err);
    }
};
export const updateApplication = async (req, res, next) => {
    try {
        const application = await updateApplicationService(param(req, "id"), req.user.id, req.body);
        handleResponse(res, 200, "Application updated", application);
    }
    catch (err) {
        next(err);
    }
};
export const withdrawApplication = async (req, res, next) => {
    try {
        await withdrawApplicationService(param(req, "id"), req.user.id);
        handleResponse(res, 200, "Application withdrawn", null);
    }
    catch (err) {
        next(err);
    }
};
export const patchApplicationStatus = async (req, res, next) => {
    try {
        const application = await patchApplicationStatusService(param(req, "id"), req.user.id, req.user.role, req.body.status);
        handleResponse(res, 200, "Application status updated", application);
    }
    catch (err) {
        next(err);
    }
};
export const sendWelcomePack = async (_req, res, next) => {
    try {
        // Email not yet wired — stub
        handleResponse(res, 200, "Welcome pack sent (stub — email not yet configured)", null);
    }
    catch (err) {
        next(err);
    }
};
export const addDocument = async (req, res, next) => {
    try {
        const doc = await addDocumentService(param(req, "id"), req.user.id, {
            type: req.body.type,
            url: req.body.url,
            key: req.body.key,
        });
        handleResponse(res, 200, "Document attached", doc);
    }
    catch (err) {
        next(err);
    }
};
export const listDocuments = async (req, res, next) => {
    try {
        const docs = await listDocumentsService(param(req, "id"), req.user.id, req.user.role);
        handleResponse(res, 200, "Documents fetched", docs);
    }
    catch (err) {
        next(err);
    }
};
export const deleteDocument = async (req, res, next) => {
    try {
        await deleteDocumentService(param(req, "id"), param(req, "docId"), req.user.id);
        handleResponse(res, 200, "Document deleted", null);
    }
    catch (err) {
        next(err);
    }
};
export const getLeaseForApplication = async (req, res, next) => {
    try {
        const lease = await getLeaseForApplicationService(param(req, "id"), req.user.id, req.user.role);
        handleResponse(res, 200, "Lease fetched", lease);
    }
    catch (err) {
        next(err);
    }
};
export const signLease = async (req, res, next) => {
    try {
        const lease = await signLeaseService(param(req, "id"), req.user.id, req.body.signedName, (req.ip ?? req.socket.remoteAddress ?? "unknown"), req.get("User-Agent") ?? "unknown");
        handleResponse(res, 200, "Lease signed", lease);
    }
    catch (err) {
        next(err);
    }
};
export const getPropertyApplicationsController = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await getPropertyApplicationsService(param(req, "id"), req.user.id, req.user.role, page, limit);
        handleResponse(res, 200, "Applications fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=application.controller.js.map