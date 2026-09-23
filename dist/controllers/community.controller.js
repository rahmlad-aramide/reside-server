import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { UserRole } from "../entities/User.js";
import { ReportCategory } from "../entities/AnonymousReport.js";
import { listNoticesService, createNoticeService, updateNoticeService, deleteNoticeService, createReportService, listReportsService, } from "../services/community.service.js";
const param = (req, key) => req.params[key];
export const listNotices = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listNoticesService(page, limit);
        handleResponse(res, 200, "Notices fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const createNotice = async (req, res, next) => {
    try {
        const data = await createNoticeService(req.user.id, {
            title: req.body.title,
            content: req.body.content,
            propertyId: req.body.propertyId,
            publishedAt: req.body.publishedAt ? new Date(req.body.publishedAt) : undefined,
        });
        handleResponse(res, 201, "Notice created", data);
    }
    catch (err) {
        next(err);
    }
};
export const updateNotice = async (req, res, next) => {
    try {
        const data = await updateNoticeService(param(req, "id"), req.user.id, req.user.role, {
            title: req.body.title,
            content: req.body.content,
            publishedAt: req.body.publishedAt ? new Date(req.body.publishedAt) : undefined,
        });
        handleResponse(res, 200, "Notice updated", data);
    }
    catch (err) {
        next(err);
    }
};
export const deleteNotice = async (req, res, next) => {
    try {
        await deleteNoticeService(param(req, "id"), req.user.id, req.user.role);
        handleResponse(res, 200, "Notice deleted", null);
    }
    catch (err) {
        next(err);
    }
};
export const createReport = async (req, res, next) => {
    try {
        const data = await createReportService({
            description: req.body.description,
            category: req.body.category,
            propertyId: req.body.propertyId,
        });
        handleResponse(res, 201, "Report submitted", data);
    }
    catch (err) {
        next(err);
    }
};
export const listReports = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listReportsService(page, limit);
        handleResponse(res, 200, "Reports fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=community.controller.js.map