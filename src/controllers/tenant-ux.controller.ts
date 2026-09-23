import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import { UserRole } from "../entities/User.ts";
import { ServiceType, ServiceStatus } from "../entities/ServiceRequest.ts";
import {
  listFavouritesService,
  addFavouriteService,
  removeFavouriteService,
  getWaitlistEntryService,
  joinWaitlistService,
  leaveWaitlistService,
  listPropertyWaitlistService,
  listPriceAlertsService,
  createPriceAlertService,
  deletePriceAlertService,
  listReviewsService,
  createReviewService,
  updateReviewService,
  deleteReviewService,
  listServiceTypesService,
  createServiceRequestService,
  listServiceRequestsService,
  getServiceRequestService,
  patchServiceStatusService,
} from "../services/tenant-ux.service.ts";

const param = (req: Request, key: string): string => req.params[key] as string;

// ── Favourites ────────────────────────────────────────────────────────────────

export const listFavourites = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listFavouritesService(req.user!.id, page, limit);
    handleResponse(res, 200, "Favourites fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const addFavourite = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await addFavouriteService(req.user!.id, req.body.propertyId as string);
    handleResponse(res, 201, "Added to favourites", data);
  } catch (err) { next(err); }
};

export const removeFavourite = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await removeFavouriteService(req.user!.id, param(req, "propertyId"));
    handleResponse(res, 200, "Removed from favourites", null);
  } catch (err) { next(err); }
};

// ── Waitlist ──────────────────────────────────────────────────────────────────

export const getWaitlistEntry = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getWaitlistEntryService(req.user!.id, param(req, "id"));
    handleResponse(res, 200, "Waitlist entry fetched", data);
  } catch (err) { next(err); }
};

export const joinWaitlist = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await joinWaitlistService(req.user!.id, param(req, "id"));
    handleResponse(res, 201, "Joined waitlist", data);
  } catch (err) { next(err); }
};

export const leaveWaitlist = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await leaveWaitlistService(req.user!.id, param(req, "id"));
    handleResponse(res, 200, "Left waitlist", null);
  } catch (err) { next(err); }
};

export const listPropertyWaitlist = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await listPropertyWaitlistService(param(req, "id"), req.user!.id);
    handleResponse(res, 200, "Waitlist fetched", data);
  } catch (err) { next(err); }
};

// ── Price Alerts ──────────────────────────────────────────────────────────────

export const listPriceAlerts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await listPriceAlertsService(req.user!.id);
    handleResponse(res, 200, "Price alerts fetched", data);
  } catch (err) { next(err); }
};

export const createPriceAlert = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await createPriceAlertService(req.user!.id, {
      propertyId: req.body.propertyId as string,
      targetPrice: req.body.targetPrice as number | undefined,
    });
    handleResponse(res, 201, "Price alert created", data);
  } catch (err) { next(err); }
};

export const deletePriceAlert = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deletePriceAlertService(param(req, "id"), req.user!.id);
    handleResponse(res, 200, "Price alert removed", null);
  } catch (err) { next(err); }
};

// ── Reviews ───────────────────────────────────────────────────────────────────

export const listReviews = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const result = await listReviewsService(param(req, "id"), page, limit);
    handleResponse(res, 200, "Reviews fetched", { reviews: result.data, avgRating: result.avgRating }, { page, limit, total: result.total });
  } catch (err) { next(err); }
};

export const createReview = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await createReviewService(req.user!.id, param(req, "id"), {
      rating: req.body.rating as number,
      content: req.body.content as string | undefined,
    });
    handleResponse(res, 201, "Review submitted", data);
  } catch (err) { next(err); }
};

export const updateReview = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await updateReviewService(req.user!.id, param(req, "id"), param(req, "reviewId"), {
      rating: req.body.rating as number | undefined,
      content: req.body.content as string | undefined,
    });
    handleResponse(res, 200, "Review updated", data);
  } catch (err) { next(err); }
};

export const deleteReview = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteReviewService(
      req.user!.id, param(req, "id"), param(req, "reviewId"),
      req.user!.role === UserRole.ADMIN,
    );
    handleResponse(res, 200, "Review removed", null);
  } catch (err) { next(err); }
};

// ── Services ──────────────────────────────────────────────────────────────────

export const listServiceTypes = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    handleResponse(res, 200, "Service types fetched", listServiceTypesService());
  } catch (err) { next(err); }
};

export const createServiceRequest = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await createServiceRequestService(req.user!.id, {
      type: req.body.type as ServiceType,
      description: req.body.description as string,
    });
    handleResponse(res, 201, "Service request submitted", data);
  } catch (err) { next(err); }
};

export const listServiceRequests = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listServiceRequestsService(req.user!.id, page, limit);
    handleResponse(res, 200, "Service requests fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const getServiceRequest = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getServiceRequestService(
      param(req, "id"), req.user!.id, req.user!.role === UserRole.ADMIN,
    );
    handleResponse(res, 200, "Service request fetched", data);
  } catch (err) { next(err); }
};

export const patchServiceStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await patchServiceStatusService(param(req, "id"), req.body.status as ServiceStatus);
    handleResponse(res, 200, "Status updated", data);
  } catch (err) { next(err); }
};
