import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { getAgentDashboardService, listAgentAssignmentsService, assignSelfToApplicationService, listAgentCommissionsService, getAgentCommissionSummaryService, } from "../services/agent.service.js";
export const getAgentDashboard = async (req, res, next) => {
    try {
        const data = await getAgentDashboardService(req.user.id);
        handleResponse(res, 200, "Dashboard fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const listAgentAssignments = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listAgentAssignmentsService(req.user.id, page, limit);
        handleResponse(res, 200, "Assignments fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const assignSelfToApplication = async (req, res, next) => {
    try {
        const data = await assignSelfToApplicationService(req.user.id, req.body.applicationId);
        handleResponse(res, 201, "Assigned to application", data);
    }
    catch (err) {
        next(err);
    }
};
export const listAgentCommissions = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listAgentCommissionsService(req.user.id, page, limit);
        handleResponse(res, 200, "Commissions fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const getAgentCommissionSummary = async (req, res, next) => {
    try {
        const data = await getAgentCommissionSummaryService(req.user.id);
        handleResponse(res, 200, "Commission summary fetched", data);
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=agent.controller.js.map