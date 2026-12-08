import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import { SaleListingStatus } from "../entities/SaleListing.ts";
import { ClosingStep, ClosingStepStatus } from "../entities/ClosingTracker.ts";
import {
  listMySaleListingsService,
  listMyReceivedOffersService,
  listSaleListingsService,
  getSaleListingService,
  getComparableSalesService,
  getMarketValueService,
  getAreaInsightsService,
  createSaleListingService,
  updateSaleListingService,
  deleteSaleListingService,
  patchSaleListingStatusService,
  listSaleListingOffersService,
  moderateSaleListingService,
  createInspectionBookingService,
  listInspectionBookingsService,
  listOffersService,
  getOfferService,
  createOfferService,
  listMyInspectionBookingsService,
  cancelInspectionBookingService,
  withdrawOfferService,
  acceptOfferService,
  rejectOfferService,
  counterOfferService,
  getEscrowService,
  depositEscrowService,
  releaseEscrowService,
  getEscrowConditionsService,
  updateEscrowConditionService,
  getClosingTrackerService,
  updateClosingStepService,
} from "../services/sale-listing.service.ts";

const param = (req: Request, key: string): string => req.params[key] as string;

// ── Sale Listings ─────────────────────────────────────────────────────────────

export const listSaleListings = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listSaleListingsService(page, limit);
    handleResponse(res, 200, "Sale listings fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const listMySaleListings = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listMySaleListingsService(req.user!.id, page, limit);
    handleResponse(res, 200, "Your sale listings fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const listMyReceivedOffers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 50);
    const { data, total } = await listMyReceivedOffersService(req.user!.id, page, limit);
    handleResponse(res, 200, "Received offers fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const getSaleListing = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getSaleListingService(param(req, "id"));
    handleResponse(res, 200, "Sale listing fetched", data);
  } catch (err) { next(err); }
};

export const getComparableSales = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getComparableSalesService(param(req, "id"));
    handleResponse(res, 200, "Comparable sales fetched", data);
  } catch (err) { next(err); }
};

export const getMarketValue = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getMarketValueService(param(req, "id"));
    handleResponse(res, 200, "Market value fetched", data);
  } catch (err) { next(err); }
};

export const getAreaInsights = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getAreaInsightsService(param(req, "id"));
    handleResponse(res, 200, "Area insights fetched", data);
  } catch (err) { next(err); }
};

export const createSaleListing = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const params: Parameters<typeof createSaleListingService>[1] = {
      propertyId: req.body.propertyId as string,
      askingPrice: Number(req.body.askingPrice),
    };
    if (req.body.negotiable !== undefined) params.negotiable = req.body.negotiable as boolean;
    if (req.body.legalDocuments !== undefined) params.legalDocuments = req.body.legalDocuments;
    if (req.body.sellerNote !== undefined) params.sellerNote = req.body.sellerNote as string;
    const data = await createSaleListingService(req.user!.id, params);
    handleResponse(res, 201, "Sale listing created", data);
  } catch (err) { next(err); }
};

export const updateSaleListing = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const params: Parameters<typeof updateSaleListingService>[2] = {};
    if (req.body.askingPrice !== undefined) params.askingPrice = Number(req.body.askingPrice);
    if (req.body.negotiable !== undefined) params.negotiable = req.body.negotiable as boolean;
    if (req.body.legalDocuments !== undefined) params.legalDocuments = req.body.legalDocuments;
    if (req.body.sellerNote !== undefined) params.sellerNote = req.body.sellerNote as string;
    const data = await updateSaleListingService(req.user!.id, param(req, "id"), params);
    handleResponse(res, 200, "Sale listing updated", data);
  } catch (err) { next(err); }
};

export const deleteSaleListing = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteSaleListingService(req.user!.id, param(req, "id"));
    handleResponse(res, 200, "Sale listing deleted", null);
  } catch (err) { next(err); }
};

export const patchSaleListingStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await patchSaleListingStatusService(req.user!.id, param(req, "id"), req.body.status as SaleListingStatus);
    handleResponse(res, 200, "Sale listing status updated", data);
  } catch (err) { next(err); }
};

export const listSaleListingOffers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listSaleListingOffersService(req.user!.id, param(req, "id"), page, limit);
    handleResponse(res, 200, "Offers fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const createSaleListingOffer = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const params: Parameters<typeof createOfferService>[2] = {
      offerAmount: Number(req.body.offerAmount),
    };
    if (req.body.message !== undefined) params.message = req.body.message as string;
    if (req.body.expiresAt !== undefined) params.expiresAt = new Date(req.body.expiresAt as string);
    if (req.body.offerType !== undefined) params.offerType = req.body.offerType as string;
    if (req.body.preferredClosing !== undefined) params.preferredClosing = req.body.preferredClosing as string;
    if (req.body.depositAmount !== undefined) params.depositAmount = Number(req.body.depositAmount);
    if (!Number.isFinite(params.offerAmount) || params.offerAmount <= 0)
      throw Object.assign(new Error("offerAmount must be a positive number"), { statusCode: 422 });
    const data = await createOfferService(req.user!.id, param(req, "id"), params);
    handleResponse(res, 201, "Offer submitted", data);
  } catch (err) { next(err); }
};

export const moderateSaleListing = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await moderateSaleListingService(param(req, "id"), req.body.status as SaleListingStatus);
    handleResponse(res, 200, "Sale listing moderated", data);
  } catch (err) { next(err); }
};

export const createInspectionBooking = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const params: Parameters<typeof createInspectionBookingService>[2] = {
      scheduledAt: new Date(req.body.scheduledAt as string),
    };
    if (req.body.notes !== undefined) params.notes = req.body.notes as string;
    if (Array.isArray(req.body.scope)) params.scope = (req.body.scope as unknown[]).map(String);
    if (req.body.inspector !== undefined) params.inspector = String(req.body.inspector);
    if (Number.isNaN(params.scheduledAt.getTime()) || params.scheduledAt.getTime() < Date.now())
      throw Object.assign(new Error("scheduledAt must be a valid future date"), { statusCode: 422 });
    const data = await createInspectionBookingService(req.user!.id, param(req, "id"), params);
    handleResponse(res, 201, "Inspection booked", data);
  } catch (err) { next(err); }
};

export const listMyInspectionBookings = async (req: Request, res: Response, next: NextFunction) => {
  try {
    handleResponse(res, 200, "Inspection bookings fetched", await listMyInspectionBookingsService(req.user!.id));
  } catch (err) { next(err); }
};

export const cancelInspectionBooking = async (req: Request, res: Response, next: NextFunction) => {
  try {
    handleResponse(res, 200, "Inspection cancelled", await cancelInspectionBookingService(req.user!.id, param(req, "bookingId")));
  } catch (err) { next(err); }
};

export const listInspectionBookings = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listInspectionBookingsService(param(req, "id"), req.user!.id, req.user!.role, page, limit);
    handleResponse(res, 200, "Inspection bookings fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

// ── Offers ────────────────────────────────────────────────────────────────────

export const listOffers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { data, total } = await listOffersService(req.user!.id, page, limit);
    handleResponse(res, 200, "Offers fetched", data, { page, limit, total });
  } catch (err) { next(err); }
};

export const getOffer = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getOfferService(param(req, "id"));
    handleResponse(res, 200, "Offer fetched", data);
  } catch (err) { next(err); }
};

export const withdrawOffer = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await withdrawOfferService(req.user!.id, param(req, "id"));
    handleResponse(res, 200, "Offer withdrawn", data);
  } catch (err) { next(err); }
};

export const acceptOffer = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await acceptOfferService(req.user!.id, param(req, "id"));
    handleResponse(res, 200, "Offer accepted", data);
  } catch (err) { next(err); }
};

export const rejectOffer = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await rejectOfferService(req.user!.id, param(req, "id"));
    handleResponse(res, 200, "Offer rejected", data);
  } catch (err) { next(err); }
};

export const counterOffer = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await counterOfferService(req.user!.id, param(req, "id"), Number(req.body.counterAmount));
    handleResponse(res, 200, "Counter offer made", data);
  } catch (err) { next(err); }
};

export const getEscrow = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getEscrowService(param(req, "id"));
    handleResponse(res, 200, "Escrow fetched", data);
  } catch (err) { next(err); }
};

export const depositEscrow = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await depositEscrowService(req.user!.id, param(req, "id"), Number(req.body.amount));
    handleResponse(res, 201, "Escrow deposit recorded", data);
  } catch (err) { next(err); }
};

export const releaseEscrow = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await releaseEscrowService(req.user!.id, param(req, "id"));
    handleResponse(res, 200, "Escrow released", data);
  } catch (err) { next(err); }
};

export const getEscrowConditions = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getEscrowConditionsService(param(req, "id"));
    handleResponse(res, 200, "Escrow conditions fetched", data);
  } catch (err) { next(err); }
};

export const updateEscrowCondition = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await updateEscrowConditionService(param(req, "id"), param(req, "conditionId"), req.body.isMet as boolean);
    handleResponse(res, 200, "Escrow condition updated", data);
  } catch (err) { next(err); }
};

export const getClosingTracker = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getClosingTrackerService(param(req, "id"));
    handleResponse(res, 200, "Closing tracker fetched", data);
  } catch (err) { next(err); }
};

export const updateClosingStep = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const params: Parameters<typeof updateClosingStepService>[2] = {
      status: req.body.status as ClosingStepStatus,
    };
    if (req.body.notes !== undefined) params.notes = req.body.notes as string;
    const data = await updateClosingStepService(param(req, "id"), param(req, "step") as ClosingStep, params);
    handleResponse(res, 200, "Closing step updated", data);
  } catch (err) { next(err); }
};
