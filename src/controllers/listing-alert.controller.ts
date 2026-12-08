import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import {
  listListingAlertsService,
  listAlertMatchesService,
  createListingAlertService,
  updateListingAlertService,
  deleteListingAlertService,
} from "../services/listing-alert.service.ts";

const param = (req: Request, key: string): string => req.params[key] as string;

export const listListingAlerts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await listListingAlertsService(req.user!.id);
    handleResponse(res, 200, "Listing alerts fetched", data);
  } catch (err) { next(err); }
};

export const createListingAlert = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const params: Parameters<typeof createListingAlertService>[1] = {};
    if (req.body.state !== undefined) params.state = req.body.state as string;
    if (req.body.lga !== undefined) params.lga = req.body.lga as string;
    if (req.body.minPrice !== undefined) params.minPrice = Number(req.body.minPrice);
    if (req.body.maxPrice !== undefined) params.maxPrice = Number(req.body.maxPrice);
    if (req.body.propertyTypes !== undefined) params.propertyTypes = req.body.propertyTypes as string[];
    if (req.body.titleType !== undefined) params.titleType = req.body.titleType as string;
    if (req.body.channels !== undefined) params.channels = req.body.channels as string[];
    const data = await createListingAlertService(req.user!.id, params);
    handleResponse(res, 201, "Listing alert created", data);
  } catch (err) { next(err); }
};

export const updateListingAlert = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const params: Parameters<typeof updateListingAlertService>[2] = {};
    if (req.body.state !== undefined) params.state = req.body.state as string;
    if (req.body.lga !== undefined) params.lga = req.body.lga as string;
    if (req.body.minPrice !== undefined) params.minPrice = Number(req.body.minPrice);
    if (req.body.maxPrice !== undefined) params.maxPrice = Number(req.body.maxPrice);
    if (req.body.propertyTypes !== undefined) params.propertyTypes = req.body.propertyTypes as string[];
    if (req.body.titleType !== undefined) params.titleType = req.body.titleType as string;
    if (req.body.channels !== undefined) params.channels = req.body.channels as string[];
    if (req.body.isActive !== undefined) params.isActive = req.body.isActive as boolean;
    const data = await updateListingAlertService(req.user!.id, param(req, "id"), params);
    handleResponse(res, 200, "Listing alert updated", data);
  } catch (err) { next(err); }
};

export const deleteListingAlert = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteListingAlertService(req.user!.id, param(req, "id"));
    handleResponse(res, 200, "Listing alert deleted", null);
  } catch (err) { next(err); }
};

export const listAlertMatches = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await listAlertMatchesService(req.user!.id);
    handleResponse(res, 200, "Alert matches fetched", data);
  } catch (err) { next(err); }
};
