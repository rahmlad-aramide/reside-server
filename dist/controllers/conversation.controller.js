import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { listConversationsService, startConversationService, getConversationService, sendMessageService, markConversationReadService, } from "../services/conversation.service.js";
const param = (req, key) => req.params[key];
export const listConversations = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listConversationsService(req.user.id, page, limit);
        handleResponse(res, 200, "Conversations fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const startConversation = async (req, res, next) => {
    try {
        const data = await startConversationService(req.user.id, req.body.recipientId);
        handleResponse(res, 201, "Conversation started", data);
    }
    catch (err) {
        next(err);
    }
};
export const getConversation = async (req, res, next) => {
    try {
        const data = await getConversationService(param(req, "id"), req.user.id);
        handleResponse(res, 200, "Conversation fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const sendMessage = async (req, res, next) => {
    try {
        const data = await sendMessageService(param(req, "id"), req.user.id, req.body.content);
        handleResponse(res, 201, "Message sent", data);
    }
    catch (err) {
        next(err);
    }
};
export const markConversationRead = async (req, res, next) => {
    try {
        await markConversationReadService(param(req, "id"), req.user.id);
        handleResponse(res, 200, "Marked as read", null);
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=conversation.controller.js.map