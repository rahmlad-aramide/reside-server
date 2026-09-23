import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { LeaseStatus } from "../entities/Lease.js";
import { RenewalStatus } from "../entities/RenewalRequest.js";
import { UserRole } from "../entities/User.js";
import { listLeasesService, getLeaseService, patchLeaseStatusService, createRenewalRequestService, listRenewalRequestsService, patchRenewalRequestService, } from "../services/lease.service.js";
const param = (req, key) => req.params[key];
export const listLeases = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listLeasesService(req.user.id, req.user.role, page, limit);
        handleResponse(res, 200, "Leases fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const getLease = async (req, res, next) => {
    try {
        const lease = await getLeaseService(param(req, "id"), req.user.id, req.user.role);
        handleResponse(res, 200, "Lease fetched", lease);
    }
    catch (err) {
        next(err);
    }
};
export const patchLeaseStatus = async (req, res, next) => {
    try {
        const lease = await patchLeaseStatusService(param(req, "id"), req.user.id, req.user.role, req.body.status);
        handleResponse(res, 200, "Lease status updated", lease);
    }
    catch (err) {
        next(err);
    }
};
export const createRenewalRequest = async (req, res, next) => {
    try {
        const renewal = await createRenewalRequestService(param(req, "id"), req.user.id, req.body.durationMonths);
        handleResponse(res, 201, "Renewal request created", renewal);
    }
    catch (err) {
        next(err);
    }
};
export const listRenewalRequests = async (req, res, next) => {
    try {
        const renewals = await listRenewalRequestsService(param(req, "id"), req.user.id, req.user.role);
        handleResponse(res, 200, "Renewal requests fetched", renewals);
    }
    catch (err) {
        next(err);
    }
};
export const patchRenewalRequest = async (req, res, next) => {
    try {
        const renewal = await patchRenewalRequestService(param(req, "id"), param(req, "reqId"), req.user.id, req.user.role, req.body.status);
        handleResponse(res, 200, "Renewal request updated", renewal);
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=lease.controller.js.map