import Joi from "joi";
import { MoveOutChecklistItem } from "../entities/MoveOutRecord.js";
export const createRoomSchema = Joi.object({
    name: Joi.string().max(100).required(),
});
export const updateRoomSchema = Joi.object({
    notes: Joi.string().max(2000).optional(),
    isComplete: Joi.boolean().optional(),
});
export const attachRoomPhotoSchema = Joi.object({
    url: Joi.string().uri().required(),
    key: Joi.string().required(),
});
export const scheduleInspectionSchema = Joi.object({
    scheduledInspectionDate: Joi.date().iso().greater("now").required(),
});
export const moveOutNoteSchema = Joi.object({
    note: Joi.string().max(2000).required(),
});
export const patchChecklistItemSchema = Joi.object({
    item: Joi.string()
        .valid(...Object.values(MoveOutChecklistItem))
        .required(),
});
//# sourceMappingURL=inspection.validation.js.map