import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import {
  listConversationsService,
  startConversationService,
  getConversationService,
  sendMessageService,
  markConversationReadService,
  getLegalAdvisorConversationService,
} from "../services/conversation.service.ts";

const param = (req: Request, key: string): string => req.params[key] as string;

export const listConversations = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listConversationsService(req.user!.id, page, limit);
    handleResponse(res, 200, "Conversations fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const startConversation = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await startConversationService(req.user!.id, req.body.recipientId as string);
    handleResponse(res, 201, "Conversation started", data);
  } catch (err) { next(err); }
};

export const getConversation = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getConversationService(param(req, "id"), req.user!.id);
    handleResponse(res, 200, "Conversation fetched", data);
  } catch (err) { next(err); }
};

export const sendMessage = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await sendMessageService(param(req, "id"), req.user!.id, req.body.content as string);
    handleResponse(res, 201, "Message sent", data);
  } catch (err) { next(err); }
};

export const markConversationRead = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await markConversationReadService(param(req, "id"), req.user!.id);
    handleResponse(res, 200, "Marked as read", null);
  } catch (err) { next(err); }
};

export const getLegalAdvisorConversation = async (req: Request, res: Response, next: NextFunction) => {
  try {
    handleResponse(res, 200, "Legal advisor conversation", await getLegalAdvisorConversationService(req.user!.id));
  } catch (err) { next(err); }
};
