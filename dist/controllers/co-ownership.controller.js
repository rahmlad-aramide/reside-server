import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { CoOwnershipStatus } from "../entities/CoOwnershipGroup.js";
import { listCoOwnershipGroupsService, createCoOwnershipGroupService, getCoOwnershipGroupService, updateCoOwnershipGroupStatusService, listGroupMembersService, addGroupMemberService, removeGroupMemberService, } from "../services/co-ownership.service.js";
const param = (req, key) => req.params[key];
export const listCoOwnershipGroups = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listCoOwnershipGroupsService(req.user.id, page, limit);
        handleResponse(res, 200, "Co-ownership groups fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const createCoOwnershipGroup = async (req, res, next) => {
    try {
        const data = await createCoOwnershipGroupService(req.user.id, {
            propertyId: req.body.propertyId,
            name: req.body.name,
            maxMembers: Number(req.body.maxMembers),
            totalPrice: Number(req.body.totalPrice),
            ownershipPercent: Number(req.body.ownershipPercent),
            contribution: Number(req.body.contribution),
        });
        handleResponse(res, 201, "Co-ownership group created", data);
    }
    catch (err) {
        next(err);
    }
};
export const getCoOwnershipGroup = async (req, res, next) => {
    try {
        const data = await getCoOwnershipGroupService(param(req, "id"));
        handleResponse(res, 200, "Co-ownership group fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const updateCoOwnershipGroupStatus = async (req, res, next) => {
    try {
        const data = await updateCoOwnershipGroupStatusService(req.user.id, param(req, "id"), req.body.status);
        handleResponse(res, 200, "Co-ownership group status updated", data);
    }
    catch (err) {
        next(err);
    }
};
export const listGroupMembers = async (req, res, next) => {
    try {
        const data = await listGroupMembersService(param(req, "id"));
        handleResponse(res, 200, "Members fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const addGroupMember = async (req, res, next) => {
    try {
        const data = await addGroupMemberService(param(req, "id"), {
            userId: req.body.userId,
            ownershipPercent: Number(req.body.ownershipPercent),
            contribution: Number(req.body.contribution),
        });
        handleResponse(res, 201, "Member added", data);
    }
    catch (err) {
        next(err);
    }
};
export const removeGroupMember = async (req, res, next) => {
    try {
        await removeGroupMemberService(param(req, "id"), param(req, "memberId"));
        handleResponse(res, 200, "Member removed", null);
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=co-ownership.controller.js.map