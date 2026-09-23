import Joi from "joi";
import { DevicePlatform } from "../entities/DeviceToken.js";
import { ReportCategory } from "../entities/AnonymousReport.js";
export const startConversationSchema = Joi.object({
    recipientId: Joi.string().uuid().required(),
});
export const sendMessageSchema = Joi.object({
    content: Joi.string().min(1).max(5000).required(),
});
export const registerDeviceSchema = Joi.object({
    token: Joi.string().required(),
    platform: Joi.string()
        .valid(...Object.values(DevicePlatform))
        .required(),
});
export const createNoticeSchema = Joi.object({
    title: Joi.string().max(200).required(),
    content: Joi.string().max(10000).required(),
    propertyId: Joi.string().uuid().optional(),
    publishedAt: Joi.date().iso().optional(),
});
export const updateNoticeSchema = Joi.object({
    title: Joi.string().max(200).optional(),
    content: Joi.string().max(10000).optional(),
    publishedAt: Joi.date().iso().optional(),
});
export const createReportSchema = Joi.object({
    description: Joi.string().min(10).max(2000).required(),
    category: Joi.string()
        .valid(...Object.values(ReportCategory))
        .required(),
    propertyId: Joi.string().uuid().optional(),
});
//# sourceMappingURL=comms.validation.js.map