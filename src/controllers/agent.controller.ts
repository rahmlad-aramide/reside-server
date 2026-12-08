import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import {
  getAgentDashboardService,
  listAgentAssignmentsService,
  assignSelfToApplicationService,
  listAgentCommissionsService,
  getAgentCommissionSummaryService,
  listOpenApplicationsService,
  listAgentClientsService,
} from "../services/agent.service.ts";

export const getAgentDashboard = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getAgentDashboardService(req.user!.id);
    handleResponse(res, 200, "Dashboard fetched", data);
  } catch (err) { next(err); }
};

export const listAgentAssignments = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listAgentAssignmentsService(req.user!.id, page, limit);
    handleResponse(res, 200, "Assignments fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const assignSelfToApplication = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await assignSelfToApplicationService(req.user!.id, req.body.applicationId as string);
    handleResponse(res, 201, "Assigned to application", data);
  } catch (err) { next(err); }
};

export const listAgentCommissions = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listAgentCommissionsService(req.user!.id, page, limit);
    handleResponse(res, 200, "Commissions fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const getAgentCommissionSummary = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getAgentCommissionSummaryService(req.user!.id);
    handleResponse(res, 200, "Commission summary fetched", data);
  } catch (err) { next(err); }
};

export const listOpenApplications = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listOpenApplicationsService(page, limit);
    handleResponse(res, 200, "Open applications fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const listAgentClients = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await listAgentClientsService(req.user!.id);
    handleResponse(res, 200, "Clients fetched", data);
  } catch (err) { next(err); }
};
