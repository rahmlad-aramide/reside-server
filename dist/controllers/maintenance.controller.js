import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { UserRole } from "../entities/User.js";
import { MaintenanceCategory, MaintenanceStatus } from "../entities/MaintenanceRequest.js";
import { createMaintenanceService, listMaintenanceService, getMaintenanceService, patchMaintenanceStatusService, } from "../services/maintenance.service.js";
const param = (req, key) => req.params[key];
export const createMaintenance = async (req, res, next) => {
    try {
        const data = await createMaintenanceService(req.user.id, {
            propertyId: req.body.propertyId,
            category: req.body.category,
            description: req.body.description,
            photoUrls: req.body.photoUrls,
        });
        handleResponse(res, 201, "Maintenance request submitted", data);
    }
    catch (err) {
        next(err);
    }
};
export const listMaintenance = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listMaintenanceService(req.user.id, req.user.role, page, limit);
        handleResponse(res, 200, "Maintenance requests fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const getMaintenance = async (req, res, next) => {
    try {
        const data = await getMaintenanceService(param(req, "id"), req.user.id, req.user.role);
        handleResponse(res, 200, "Maintenance request fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const patchMaintenanceStatus = async (req, res, next) => {
    try {
        const data = await patchMaintenanceStatusService(param(req, "id"), req.user.id, req.user.role, req.body.status);
        handleResponse(res, 200, "Status updated", data);
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=maintenance.controller.js.map