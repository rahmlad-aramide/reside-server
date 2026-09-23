import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import { UserRole } from "../entities/User.ts";
import { MoveOutChecklistItem } from "../entities/MoveOutRecord.ts";
import {
  getMoveInService,
  createMoveInService,
  getMoveInRoomsService,
  createMoveInRoomService,
  updateMoveInRoomService,
  addMoveInRoomPhotoService,
  deleteMoveInRoomPhotoService,
  getMoveOutService,
  createMoveOutService,
  patchChecklistItemService,
  getMoveOutRoomsService,
  updateMoveOutRoomService,
  addMoveOutRoomPhotoService,
  scheduleInspectionService,
  getRefundEstimateService,
  addMoveOutNoteService,
} from "../services/inspection.service.ts";

const param = (req: Request, key: string): string => req.params[key] as string;

// ── Move-In ───────────────────────────────────────────────────────────────────

export const getMoveIn = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getMoveInService(param(req, "id"), req.user!.id, req.user!.role as UserRole);
    handleResponse(res, 200, "Move-in inspection fetched", data);
  } catch (err) { next(err); }
};

export const createMoveIn = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await createMoveInService(param(req, "id"), req.user!.id);
    handleResponse(res, 201, "Move-in inspection created", data);
  } catch (err) { next(err); }
};

export const getMoveInRooms = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getMoveInRoomsService(param(req, "id"), req.user!.id, req.user!.role as UserRole);
    handleResponse(res, 200, "Rooms fetched", data);
  } catch (err) { next(err); }
};

export const createMoveInRoom = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await createMoveInRoomService(param(req, "id"), req.user!.id, req.body.name as string);
    handleResponse(res, 201, "Room added", data);
  } catch (err) { next(err); }
};

export const updateMoveInRoom = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await updateMoveInRoomService(
      param(req, "id"), param(req, "roomId"), req.user!.id,
      { notes: req.body.notes as string | undefined, isComplete: req.body.isComplete as boolean | undefined },
    );
    handleResponse(res, 200, "Room updated", data);
  } catch (err) { next(err); }
};

export const addMoveInRoomPhoto = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await addMoveInRoomPhotoService(
      param(req, "id"), param(req, "roomId"), req.user!.id,
      { url: req.body.url as string, key: req.body.key as string },
    );
    handleResponse(res, 201, "Photo added", data);
  } catch (err) { next(err); }
};

export const deleteMoveInRoomPhoto = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteMoveInRoomPhotoService(param(req, "id"), param(req, "roomId"), param(req, "photoId"), req.user!.id);
    handleResponse(res, 200, "Photo removed", null);
  } catch (err) { next(err); }
};

// ── Move-Out ──────────────────────────────────────────────────────────────────

export const getMoveOut = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getMoveOutService(param(req, "id"), req.user!.id, req.user!.role as UserRole);
    handleResponse(res, 200, "Move-out record fetched", data);
  } catch (err) { next(err); }
};

export const createMoveOut = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await createMoveOutService(param(req, "id"), req.user!.id);
    handleResponse(res, 201, "Move-out initiated", data);
  } catch (err) { next(err); }
};

export const patchChecklistItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await patchChecklistItemService(
      param(req, "id"), req.body.item as MoveOutChecklistItem, req.user!.id,
    );
    handleResponse(res, 200, "Checklist item updated", data);
  } catch (err) { next(err); }
};

export const getMoveOutRooms = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getMoveOutRoomsService(param(req, "id"), req.user!.id, req.user!.role as UserRole);
    handleResponse(res, 200, "Rooms fetched", data);
  } catch (err) { next(err); }
};

export const updateMoveOutRoom = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await updateMoveOutRoomService(
      param(req, "id"), param(req, "roomId"), req.user!.id,
      { notes: req.body.notes as string | undefined, isComplete: req.body.isComplete as boolean | undefined },
    );
    handleResponse(res, 200, "Room updated", data);
  } catch (err) { next(err); }
};

export const addMoveOutRoomPhoto = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await addMoveOutRoomPhotoService(
      param(req, "id"), param(req, "roomId"), req.user!.id,
      { url: req.body.url as string, key: req.body.key as string },
    );
    handleResponse(res, 201, "Photo added", data);
  } catch (err) { next(err); }
};

export const scheduleInspection = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await scheduleInspectionService(
      param(req, "id"), req.user!.id, new Date(req.body.scheduledInspectionDate as string),
    );
    handleResponse(res, 200, "Inspection scheduled", data);
  } catch (err) { next(err); }
};

export const getRefundEstimate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getRefundEstimateService(param(req, "id"), req.user!.id, req.user!.role as UserRole);
    handleResponse(res, 200, "Refund estimate fetched", data);
  } catch (err) { next(err); }
};

export const addMoveOutNote = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await addMoveOutNoteService(param(req, "id"), req.user!.id, req.body.note as string);
    handleResponse(res, 200, "Note added", data);
  } catch (err) { next(err); }
};
