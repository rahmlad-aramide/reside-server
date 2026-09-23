import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { AnnouncementAudience } from "../entities/Announcement.js";
import { listAnnouncementsService, getAnnouncementService, createAnnouncementService, updateAnnouncementService, deleteAnnouncementService, sendAnnouncementService, } from "../services/announcement.service.js";
const param = (req, key) => req.params[key];
export const listAnnouncements = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listAnnouncementsService(page, limit);
        handleResponse(res, 200, "Announcements fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const getAnnouncement = async (req, res, next) => {
    try {
        const data = await getAnnouncementService(param(req, "id"));
        handleResponse(res, 200, "Announcement fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const createAnnouncement = async (req, res, next) => {
    try {
        const params = {
            title: req.body.title,
            body: req.body.body,
        };
        if (req.body.audience !== undefined)
            params.audience = req.body.audience;
        if (req.body.propertyId !== undefined)
            params.propertyId = req.body.propertyId;
        if (req.body.unitId !== undefined)
            params.unitId = req.body.unitId;
        if (req.body.scheduledAt !== undefined)
            params.scheduledAt = new Date(req.body.scheduledAt);
        const data = await createAnnouncementService(req.user.id, params);
        handleResponse(res, 201, "Announcement created", data);
    }
    catch (err) {
        next(err);
    }
};
export const updateAnnouncement = async (req, res, next) => {
    try {
        const params = {};
        if (req.body.title !== undefined)
            params.title = req.body.title;
        if (req.body.body !== undefined)
            params.body = req.body.body;
        if (req.body.audience !== undefined)
            params.audience = req.body.audience;
        if (req.body.scheduledAt !== undefined)
            params.scheduledAt = new Date(req.body.scheduledAt);
        const data = await updateAnnouncementService(req.user.id, param(req, "id"), params);
        handleResponse(res, 200, "Announcement updated", data);
    }
    catch (err) {
        next(err);
    }
};
export const deleteAnnouncement = async (req, res, next) => {
    try {
        await deleteAnnouncementService(req.user.id, param(req, "id"));
        handleResponse(res, 200, "Announcement deleted", null);
    }
    catch (err) {
        next(err);
    }
};
export const sendAnnouncement = async (req, res, next) => {
    try {
        const data = await sendAnnouncementService(req.user.id, param(req, "id"));
        handleResponse(res, 200, "Announcement sent", data);
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=announcement.controller.js.map