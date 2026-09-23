import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { PropertyStatus } from "../entities/Property.js";
import { DisputeStatus } from "../entities/Dispute.js";
import { getAnalyticsService, listAdminPropertiesService, moderatePropertyService, listDisputesService, createDisputeService, getDisputeService, patchDisputeStatusService, refundPaymentService, listAuditLogsService, } from "../services/admin.service.js";
const param = (req, key) => req.params[key];
export const getAnalytics = async (req, res, next) => {
    try {
        const data = await getAnalyticsService();
        handleResponse(res, 200, "Analytics fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const listAdminProperties = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listAdminPropertiesService(page, limit);
        handleResponse(res, 200, "Properties fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const moderateProperty = async (req, res, next) => {
    try {
        const data = await moderatePropertyService(req.user.id, param(req, "id"), req.body.status, req.body.note);
        handleResponse(res, 200, "Property moderated", data);
    }
    catch (err) {
        next(err);
    }
};
export const listDisputes = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listDisputesService(page, limit);
        handleResponse(res, 200, "Disputes fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const createDispute = async (req, res, next) => {
    try {
        const data = await createDisputeService(req.user.id, {
            raisedById: req.body.raisedById,
            propertyId: req.body.propertyId,
            leaseId: req.body.leaseId,
            description: req.body.description,
        });
        handleResponse(res, 201, "Dispute created", data);
    }
    catch (err) {
        next(err);
    }
};
export const getDispute = async (req, res, next) => {
    try {
        const data = await getDisputeService(param(req, "id"));
        handleResponse(res, 200, "Dispute fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const patchDisputeStatus = async (req, res, next) => {
    try {
        const data = await patchDisputeStatusService(req.user.id, param(req, "id"), req.body.status);
        handleResponse(res, 200, "Dispute status updated", data);
    }
    catch (err) {
        next(err);
    }
};
export const refundPayment = async (req, res, next) => {
    try {
        const data = await refundPaymentService(req.user.id, param(req, "id"));
        handleResponse(res, 200, "Payment refunded", data);
    }
    catch (err) {
        next(err);
    }
};
export const listAuditLogs = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listAuditLogsService(page, limit);
        handleResponse(res, 200, "Audit log fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=admin.controller.js.map