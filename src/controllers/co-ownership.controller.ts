import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import { CoOwnershipStatus } from "../entities/CoOwnershipGroup.ts";
import {
  listCoOwnershipGroupsService,
  createCoOwnershipGroupService,
  getCoOwnershipGroupService,
  updateCoOwnershipGroupStatusService,
  listGroupMembersService,
  addGroupMemberService,
  removeGroupMemberService,
  updateAgreementService,
} from "../services/co-ownership.service.ts";

const param = (req: Request, key: string): string => req.params[key] as string;

export const listCoOwnershipGroups = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listCoOwnershipGroupsService(req.user!.id, page, limit);
    handleResponse(res, 200, "Co-ownership groups fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const createCoOwnershipGroup = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await createCoOwnershipGroupService(req.user!.id, {
      propertyId: req.body.propertyId as string,
      name: req.body.name as string,
      maxMembers: Number(req.body.maxMembers),
      totalPrice: Number(req.body.totalPrice),
      ownershipPercent: Number(req.body.ownershipPercent),
      contribution: Number(req.body.contribution),
    });
    handleResponse(res, 201, "Co-ownership group created", data);
  } catch (err) { next(err); }
};

export const getCoOwnershipGroup = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getCoOwnershipGroupService(param(req, "id"));
    handleResponse(res, 200, "Co-ownership group fetched", data);
  } catch (err) { next(err); }
};

export const updateCoOwnershipGroupStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await updateCoOwnershipGroupStatusService(
      req.user!.id,
      param(req, "id"),
      req.body.status as CoOwnershipStatus,
    );
    handleResponse(res, 200, "Co-ownership group status updated", data);
  } catch (err) { next(err); }
};

export const listGroupMembers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await listGroupMembersService(param(req, "id"));
    handleResponse(res, 200, "Members fetched", data);
  } catch (err) { next(err); }
};

export const addGroupMember = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await addGroupMemberService(param(req, "id"), {
      ...(req.body.userId && { userId: req.body.userId as string }),
      ...(req.body.email && { email: req.body.email as string }),
      ownershipPercent: Number(req.body.ownershipPercent),
      contribution: Number(req.body.contribution),
    });
    handleResponse(res, 201, "Member added", data);
  } catch (err) { next(err); }
};

export const removeGroupMember = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await removeGroupMemberService(param(req, "id"), param(req, "memberId"));
    handleResponse(res, 200, "Member removed", null);
  } catch (err) { next(err); }
};

export const updateAgreement = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { structure, exit, management } = req.body as Record<string, unknown>;
    const agreement: { structure?: string; exit?: string; management?: string } = {};
    if (typeof structure === "string") agreement.structure = structure;
    if (typeof exit === "string") agreement.exit = exit;
    if (typeof management === "string") agreement.management = management;
    handleResponse(res, 200, "Agreement saved", await updateAgreementService(req.user!.id, param(req, "id"), agreement));
  } catch (err) { next(err); }
};
