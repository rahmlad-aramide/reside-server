import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { UserRole } from "../entities/User.js";
import { MoveOutChecklistItem } from "../entities/MoveOutRecord.js";
import { getMoveInService, createMoveInService, getMoveInRoomsService, createMoveInRoomService, updateMoveInRoomService, addMoveInRoomPhotoService, deleteMoveInRoomPhotoService, getMoveOutService, createMoveOutService, patchChecklistItemService, getMoveOutRoomsService, updateMoveOutRoomService, addMoveOutRoomPhotoService, scheduleInspectionService, getRefundEstimateService, addMoveOutNoteService, } from "../services/inspection.service.js";
const param = (req, key) => req.params[key];
// ── Move-In ───────────────────────────────────────────────────────────────────
export const getMoveIn = async (req, res, next) => {
    try {
        const data = await getMoveInService(param(req, "id"), req.user.id, req.user.role);
        handleResponse(res, 200, "Move-in inspection fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const createMoveIn = async (req, res, next) => {
    try {
        const data = await createMoveInService(param(req, "id"), req.user.id);
        handleResponse(res, 201, "Move-in inspection created", data);
    }
    catch (err) {
        next(err);
    }
};
export const getMoveInRooms = async (req, res, next) => {
    try {
        const data = await getMoveInRoomsService(param(req, "id"), req.user.id, req.user.role);
        handleResponse(res, 200, "Rooms fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const createMoveInRoom = async (req, res, next) => {
    try {
        const data = await createMoveInRoomService(param(req, "id"), req.user.id, req.body.name);
        handleResponse(res, 201, "Room added", data);
    }
    catch (err) {
        next(err);
    }
};
export const updateMoveInRoom = async (req, res, next) => {
    try {
        const data = await updateMoveInRoomService(param(req, "id"), param(req, "roomId"), req.user.id, { notes: req.body.notes, isComplete: req.body.isComplete });
        handleResponse(res, 200, "Room updated", data);
    }
    catch (err) {
        next(err);
    }
};
export const addMoveInRoomPhoto = async (req, res, next) => {
    try {
        const data = await addMoveInRoomPhotoService(param(req, "id"), param(req, "roomId"), req.user.id, { url: req.body.url, key: req.body.key });
        handleResponse(res, 201, "Photo added", data);
    }
    catch (err) {
        next(err);
    }
};
export const deleteMoveInRoomPhoto = async (req, res, next) => {
    try {
        await deleteMoveInRoomPhotoService(param(req, "id"), param(req, "roomId"), param(req, "photoId"), req.user.id);
        handleResponse(res, 200, "Photo removed", null);
    }
    catch (err) {
        next(err);
    }
};
// ── Move-Out ──────────────────────────────────────────────────────────────────
export const getMoveOut = async (req, res, next) => {
    try {
        const data = await getMoveOutService(param(req, "id"), req.user.id, req.user.role);
        handleResponse(res, 200, "Move-out record fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const createMoveOut = async (req, res, next) => {
    try {
        const data = await createMoveOutService(param(req, "id"), req.user.id);
        handleResponse(res, 201, "Move-out initiated", data);
    }
    catch (err) {
        next(err);
    }
};
export const patchChecklistItem = async (req, res, next) => {
    try {
        const data = await patchChecklistItemService(param(req, "id"), req.body.item, req.user.id);
        handleResponse(res, 200, "Checklist item updated", data);
    }
    catch (err) {
        next(err);
    }
};
export const getMoveOutRooms = async (req, res, next) => {
    try {
        const data = await getMoveOutRoomsService(param(req, "id"), req.user.id, req.user.role);
        handleResponse(res, 200, "Rooms fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const updateMoveOutRoom = async (req, res, next) => {
    try {
        const data = await updateMoveOutRoomService(param(req, "id"), param(req, "roomId"), req.user.id, { notes: req.body.notes, isComplete: req.body.isComplete });
        handleResponse(res, 200, "Room updated", data);
    }
    catch (err) {
        next(err);
    }
};
export const addMoveOutRoomPhoto = async (req, res, next) => {
    try {
        const data = await addMoveOutRoomPhotoService(param(req, "id"), param(req, "roomId"), req.user.id, { url: req.body.url, key: req.body.key });
        handleResponse(res, 201, "Photo added", data);
    }
    catch (err) {
        next(err);
    }
};
export const scheduleInspection = async (req, res, next) => {
    try {
        const data = await scheduleInspectionService(param(req, "id"), req.user.id, new Date(req.body.scheduledInspectionDate));
        handleResponse(res, 200, "Inspection scheduled", data);
    }
    catch (err) {
        next(err);
    }
};
export const getRefundEstimate = async (req, res, next) => {
    try {
        const data = await getRefundEstimateService(param(req, "id"), req.user.id, req.user.role);
        handleResponse(res, 200, "Refund estimate fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const addMoveOutNote = async (req, res, next) => {
    try {
        const data = await addMoveOutNoteService(param(req, "id"), req.user.id, req.body.note);
        handleResponse(res, 200, "Note added", data);
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=inspection.controller.js.map