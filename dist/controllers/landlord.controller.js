import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { getLandlordDashboardService, getLandlordTenantsService, getTenantPaymentsForLandlordService, getLandlordPayoutsService, } from "../services/landlord.service.js";
const param = (req, key) => req.params[key];
export const getLandlordDashboard = async (req, res, next) => {
    try {
        const data = await getLandlordDashboardService(req.user.id);
        handleResponse(res, 200, "Dashboard fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const getLandlordTenants = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await getLandlordTenantsService(req.user.id, page, limit);
        handleResponse(res, 200, "Tenants fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const getTenantPayments = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await getTenantPaymentsForLandlordService(req.user.id, param(req, "tenantId"), page, limit);
        handleResponse(res, 200, "Tenant payments fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const getLandlordPayouts = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await getLandlordPayoutsService(req.user.id, page, limit);
        handleResponse(res, 200, "Payouts fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=landlord.controller.js.map