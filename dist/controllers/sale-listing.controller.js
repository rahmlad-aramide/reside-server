import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { SaleListingStatus } from "../entities/SaleListing.js";
import { ClosingStep, ClosingStepStatus } from "../entities/ClosingTracker.js";
import { listSaleListingsService, getSaleListingService, getComparableSalesService, getMarketValueService, getAreaInsightsService, createSaleListingService, updateSaleListingService, deleteSaleListingService, patchSaleListingStatusService, listSaleListingOffersService, moderateSaleListingService, createInspectionBookingService, listInspectionBookingsService, listOffersService, getOfferService, createOfferService, withdrawOfferService, acceptOfferService, rejectOfferService, counterOfferService, getEscrowService, depositEscrowService, releaseEscrowService, getEscrowConditionsService, updateEscrowConditionService, getClosingTrackerService, updateClosingStepService, } from "../services/sale-listing.service.js";
const param = (req, key) => req.params[key];
// ── Sale Listings ─────────────────────────────────────────────────────────────
export const listSaleListings = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listSaleListingsService(page, limit);
        handleResponse(res, 200, "Sale listings fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const getSaleListing = async (req, res, next) => {
    try {
        const data = await getSaleListingService(param(req, "id"));
        handleResponse(res, 200, "Sale listing fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const getComparableSales = async (req, res, next) => {
    try {
        const data = await getComparableSalesService(param(req, "id"));
        handleResponse(res, 200, "Comparable sales fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const getMarketValue = async (req, res, next) => {
    try {
        const data = await getMarketValueService(param(req, "id"));
        handleResponse(res, 200, "Market value fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const getAreaInsights = async (req, res, next) => {
    try {
        const data = await getAreaInsightsService(param(req, "id"));
        handleResponse(res, 200, "Area insights fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const createSaleListing = async (req, res, next) => {
    try {
        const params = {
            propertyId: req.body.propertyId,
            askingPrice: Number(req.body.askingPrice),
        };
        if (req.body.negotiable !== undefined)
            params.negotiable = req.body.negotiable;
        if (req.body.legalDocuments !== undefined)
            params.legalDocuments = req.body.legalDocuments;
        if (req.body.sellerNote !== undefined)
            params.sellerNote = req.body.sellerNote;
        const data = await createSaleListingService(req.user.id, params);
        handleResponse(res, 201, "Sale listing created", data);
    }
    catch (err) {
        next(err);
    }
};
export const updateSaleListing = async (req, res, next) => {
    try {
        const params = {};
        if (req.body.askingPrice !== undefined)
            params.askingPrice = Number(req.body.askingPrice);
        if (req.body.negotiable !== undefined)
            params.negotiable = req.body.negotiable;
        if (req.body.legalDocuments !== undefined)
            params.legalDocuments = req.body.legalDocuments;
        if (req.body.sellerNote !== undefined)
            params.sellerNote = req.body.sellerNote;
        const data = await updateSaleListingService(req.user.id, param(req, "id"), params);
        handleResponse(res, 200, "Sale listing updated", data);
    }
    catch (err) {
        next(err);
    }
};
export const deleteSaleListing = async (req, res, next) => {
    try {
        await deleteSaleListingService(req.user.id, param(req, "id"));
        handleResponse(res, 200, "Sale listing deleted", null);
    }
    catch (err) {
        next(err);
    }
};
export const patchSaleListingStatus = async (req, res, next) => {
    try {
        const data = await patchSaleListingStatusService(req.user.id, param(req, "id"), req.body.status);
        handleResponse(res, 200, "Sale listing status updated", data);
    }
    catch (err) {
        next(err);
    }
};
export const listSaleListingOffers = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listSaleListingOffersService(req.user.id, param(req, "id"), page, limit);
        handleResponse(res, 200, "Offers fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const createSaleListingOffer = async (req, res, next) => {
    try {
        const params = {
            offerAmount: Number(req.body.offerAmount),
        };
        if (req.body.message !== undefined)
            params.message = req.body.message;
        if (req.body.expiresAt !== undefined)
            params.expiresAt = new Date(req.body.expiresAt);
        const data = await createOfferService(req.user.id, param(req, "id"), params);
        handleResponse(res, 201, "Offer submitted", data);
    }
    catch (err) {
        next(err);
    }
};
export const moderateSaleListing = async (req, res, next) => {
    try {
        const data = await moderateSaleListingService(param(req, "id"), req.body.status);
        handleResponse(res, 200, "Sale listing moderated", data);
    }
    catch (err) {
        next(err);
    }
};
export const createInspectionBooking = async (req, res, next) => {
    try {
        const params = {
            scheduledAt: new Date(req.body.scheduledAt),
        };
        if (req.body.notes !== undefined)
            params.notes = req.body.notes;
        const data = await createInspectionBookingService(req.user.id, param(req, "id"), params);
        handleResponse(res, 201, "Inspection booked", data);
    }
    catch (err) {
        next(err);
    }
};
export const listInspectionBookings = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listInspectionBookingsService(param(req, "id"), req.user.id, req.user.role, page, limit);
        handleResponse(res, 200, "Inspection bookings fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
// ── Offers ────────────────────────────────────────────────────────────────────
export const listOffers = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listOffersService(req.user.id, page, limit);
        handleResponse(res, 200, "Offers fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const getOffer = async (req, res, next) => {
    try {
        const data = await getOfferService(param(req, "id"));
        handleResponse(res, 200, "Offer fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const withdrawOffer = async (req, res, next) => {
    try {
        const data = await withdrawOfferService(req.user.id, param(req, "id"));
        handleResponse(res, 200, "Offer withdrawn", data);
    }
    catch (err) {
        next(err);
    }
};
export const acceptOffer = async (req, res, next) => {
    try {
        const data = await acceptOfferService(req.user.id, param(req, "id"));
        handleResponse(res, 200, "Offer accepted", data);
    }
    catch (err) {
        next(err);
    }
};
export const rejectOffer = async (req, res, next) => {
    try {
        const data = await rejectOfferService(req.user.id, param(req, "id"));
        handleResponse(res, 200, "Offer rejected", data);
    }
    catch (err) {
        next(err);
    }
};
export const counterOffer = async (req, res, next) => {
    try {
        const data = await counterOfferService(req.user.id, param(req, "id"), Number(req.body.counterAmount));
        handleResponse(res, 200, "Counter offer made", data);
    }
    catch (err) {
        next(err);
    }
};
export const getEscrow = async (req, res, next) => {
    try {
        const data = await getEscrowService(param(req, "id"));
        handleResponse(res, 200, "Escrow fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const depositEscrow = async (req, res, next) => {
    try {
        const data = await depositEscrowService(req.user.id, param(req, "id"), Number(req.body.amount));
        handleResponse(res, 201, "Escrow deposit recorded", data);
    }
    catch (err) {
        next(err);
    }
};
export const releaseEscrow = async (req, res, next) => {
    try {
        const data = await releaseEscrowService(req.user.id, param(req, "id"));
        handleResponse(res, 200, "Escrow released", data);
    }
    catch (err) {
        next(err);
    }
};
export const getEscrowConditions = async (req, res, next) => {
    try {
        const data = await getEscrowConditionsService(param(req, "id"));
        handleResponse(res, 200, "Escrow conditions fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const updateEscrowCondition = async (req, res, next) => {
    try {
        const data = await updateEscrowConditionService(param(req, "id"), param(req, "conditionId"), req.body.isMet);
        handleResponse(res, 200, "Escrow condition updated", data);
    }
    catch (err) {
        next(err);
    }
};
export const getClosingTracker = async (req, res, next) => {
    try {
        const data = await getClosingTrackerService(param(req, "id"));
        handleResponse(res, 200, "Closing tracker fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const updateClosingStep = async (req, res, next) => {
    try {
        const params = {
            status: req.body.status,
        };
        if (req.body.notes !== undefined)
            params.notes = req.body.notes;
        const data = await updateClosingStepService(param(req, "id"), param(req, "step"), params);
        handleResponse(res, 200, "Closing step updated", data);
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=sale-listing.controller.js.map