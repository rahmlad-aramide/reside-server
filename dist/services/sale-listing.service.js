import { AppDataSource } from "../data-source.js";
import { SaleListing, SaleListingStatus } from "../entities/SaleListing.js";
import { PurchaseOffer, OfferStatus } from "../entities/PurchaseOffer.js";
import { Escrow, EscrowStatus } from "../entities/Escrow.js";
import { EscrowCondition } from "../entities/EscrowCondition.js";
import { ClosingTracker, ClosingStep, ClosingStepStatus } from "../entities/ClosingTracker.js";
import { InspectionBooking, InspectionBookingStatus } from "../entities/InspectionBooking.js";
import { ComparableSale } from "../entities/ComparableSale.js";
import { Property } from "../entities/Property.js";
import { UserRole } from "../entities/User.js";
const listingRepo = () => AppDataSource.getRepository(SaleListing);
const offerRepo = () => AppDataSource.getRepository(PurchaseOffer);
const escrowRepo = () => AppDataSource.getRepository(Escrow);
const conditionRepo = () => AppDataSource.getRepository(EscrowCondition);
const closingRepo = () => AppDataSource.getRepository(ClosingTracker);
const bookingRepo = () => AppDataSource.getRepository(InspectionBooking);
// ── Sale Listings ─────────────────────────────────────────────────────────────
export const listSaleListingsService = async (page, limit) => {
    const [data, total] = await listingRepo().findAndCount({
        where: { status: SaleListingStatus.ACTIVE },
        relations: { property: true, seller: true },
        order: { createdAt: "DESC" },
        skip: (page - 1) * limit,
        take: limit,
    });
    return { data, total };
};
export const getSaleListingService = async (id) => {
    const listing = await listingRepo().findOne({
        where: { id },
        relations: { property: true, seller: true },
    });
    if (!listing)
        throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });
    return listing;
};
export const getComparableSalesService = async (id) => {
    const listing = await listingRepo().findOne({ where: { id }, relations: { property: true } });
    if (!listing)
        throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });
    const property = listing.property;
    return AppDataSource.getRepository(ComparableSale).createQueryBuilder("cs")
        .where("cs.state = :state", { state: property.state })
        .andWhere("cs.lga = :lga", { lga: property.lga })
        .orderBy("cs.soldAt", "DESC")
        .limit(10)
        .getMany();
};
export const getMarketValueService = async (id) => {
    const listing = await listingRepo().findOne({ where: { id }, relations: { property: true } });
    if (!listing)
        throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });
    const comps = await AppDataSource.getRepository(ComparableSale)
        .createQueryBuilder("cs")
        .select("AVG(cs.salePrice)", "avgPrice")
        .where("cs.state = :state", { state: listing.property.state })
        .getRawOne();
    return { estimatedValue: comps.avgPrice ? Math.round(Number(comps.avgPrice)) : null, currency: "NGN (kobo)" };
};
export const getAreaInsightsService = async (id) => {
    const listing = await listingRepo().findOne({ where: { id }, relations: { property: true } });
    if (!listing)
        throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });
    const totalInArea = await listingRepo().count({ where: { status: SaleListingStatus.ACTIVE } });
    return { state: listing.property.state, lga: listing.property.lga, activeListings: totalInArea };
};
export const createSaleListingService = async (sellerId, params) => {
    const property = await AppDataSource.getRepository(Property).findOne({ where: { id: params.propertyId, landlordId: sellerId } });
    if (!property)
        throw Object.assign(new Error("Property not found or not owned by you"), { statusCode: 404 });
    const listing = listingRepo().create({
        propertyId: params.propertyId,
        sellerId,
        askingPrice: params.askingPrice,
        status: SaleListingStatus.DRAFT,
        ...(params.negotiable !== undefined && { negotiable: params.negotiable }),
        ...(params.legalDocuments !== undefined && { legalDocuments: params.legalDocuments }),
        ...(params.sellerNote !== undefined && { sellerNote: params.sellerNote }),
    });
    return listingRepo().save(listing);
};
export const updateSaleListingService = async (sellerId, id, params) => {
    const listing = await listingRepo().findOne({ where: { id, sellerId } });
    if (!listing)
        throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });
    await listingRepo().update(id, params);
    return listingRepo().findOne({ where: { id }, relations: { property: true, seller: true } });
};
export const deleteSaleListingService = async (sellerId, id) => {
    const listing = await listingRepo().findOne({ where: { id, sellerId } });
    if (!listing)
        throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });
    await listingRepo().softDelete(id);
};
export const patchSaleListingStatusService = async (sellerId, id, status) => {
    const listing = await listingRepo().findOne({ where: { id, sellerId } });
    if (!listing)
        throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });
    await listingRepo().update(id, { status });
    return listingRepo().findOne({ where: { id }, relations: { property: true, seller: true } });
};
export const listSaleListingOffersService = async (sellerId, id, page, limit) => {
    const listing = await listingRepo().findOne({ where: { id, sellerId } });
    if (!listing)
        throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });
    const [data, total] = await offerRepo().findAndCount({
        where: { saleListingId: id },
        relations: { buyer: true },
        order: { createdAt: "DESC" },
        skip: (page - 1) * limit,
        take: limit,
    });
    return { data, total };
};
export const moderateSaleListingService = async (id, status) => {
    const listing = await listingRepo().findOne({ where: { id } });
    if (!listing)
        throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });
    await listingRepo().update(id, { status });
    return listingRepo().findOne({ where: { id }, relations: { property: true, seller: true } });
};
// ── Inspection Bookings ────────────────────────────────────────────────────────
export const createInspectionBookingService = async (buyerId, saleListingId, params) => {
    const listing = await listingRepo().findOne({ where: { id: saleListingId } });
    if (!listing)
        throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });
    const booking = bookingRepo().create({
        propertyId: listing.propertyId,
        buyerId,
        scheduledAt: params.scheduledAt,
        status: InspectionBookingStatus.PENDING,
        ...(params.notes !== undefined && { notes: params.notes }),
    });
    return bookingRepo().save(booking);
};
export const listInspectionBookingsService = async (saleListingId, userId, userRole, page, limit) => {
    const listing = await listingRepo().findOne({ where: { id: saleListingId } });
    if (!listing)
        throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });
    const where = userRole === UserRole.LANDLORD
        ? { propertyId: listing.propertyId }
        : { propertyId: listing.propertyId, buyerId: userId };
    const [data, total] = await bookingRepo().findAndCount({
        where,
        relations: { buyer: true, property: true },
        order: { scheduledAt: "DESC" },
        skip: (page - 1) * limit,
        take: limit,
    });
    return { data, total };
};
// ── Purchase Offers ────────────────────────────────────────────────────────────
export const listOffersService = async (buyerId, page, limit) => {
    const [data, total] = await offerRepo().findAndCount({
        where: { buyerId },
        relations: { saleListing: { property: true } },
        order: { createdAt: "DESC" },
        skip: (page - 1) * limit,
        take: limit,
    });
    return { data, total };
};
export const getOfferService = async (id) => {
    const offer = await offerRepo().findOne({
        where: { id },
        relations: { saleListing: { property: true }, buyer: true },
    });
    if (!offer)
        throw Object.assign(new Error("Offer not found"), { statusCode: 404 });
    return offer;
};
export const createOfferService = async (buyerId, saleListingId, params) => {
    const listing = await listingRepo().findOne({ where: { id: saleListingId } });
    if (!listing)
        throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });
    if (listing.status !== SaleListingStatus.ACTIVE)
        throw Object.assign(new Error("Listing is not active"), { statusCode: 400 });
    const offer = offerRepo().create({
        saleListingId,
        buyerId,
        offerAmount: params.offerAmount,
        status: OfferStatus.PENDING,
        ...(params.message !== undefined && { message: params.message }),
        ...(params.expiresAt !== undefined && { expiresAt: params.expiresAt }),
    });
    return offerRepo().save(offer);
};
export const withdrawOfferService = async (buyerId, id) => {
    const offer = await offerRepo().findOne({ where: { id, buyerId } });
    if (!offer)
        throw Object.assign(new Error("Offer not found"), { statusCode: 404 });
    if (offer.status !== OfferStatus.PENDING && offer.status !== OfferStatus.COUNTERED)
        throw Object.assign(new Error("Only pending or countered offers can be withdrawn"), { statusCode: 400 });
    await offerRepo().update(id, { status: OfferStatus.WITHDRAWN });
    return offerRepo().findOne({ where: { id } });
};
export const acceptOfferService = async (sellerId, id) => {
    const offer = await offerRepo().findOne({ where: { id }, relations: { saleListing: true } });
    if (!offer)
        throw Object.assign(new Error("Offer not found"), { statusCode: 404 });
    if (offer.saleListing.sellerId !== sellerId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    if (offer.status !== OfferStatus.PENDING && offer.status !== OfferStatus.COUNTERED)
        throw Object.assign(new Error("Offer cannot be accepted in its current state"), { statusCode: 400 });
    await offerRepo().update(id, { status: OfferStatus.ACCEPTED });
    await listingRepo().update(offer.saleListingId, { status: SaleListingStatus.UNDER_OFFER });
    // Auto-create closing tracker steps
    const steps = Object.values(ClosingStep);
    for (const step of steps) {
        const tracker = closingRepo().create({
            offerId: id,
            step,
            status: step === ClosingStep.OFFER_ACCEPTED ? ClosingStepStatus.COMPLETED : ClosingStepStatus.PENDING,
            ...(step === ClosingStep.OFFER_ACCEPTED && { completedAt: new Date() }),
        });
        await closingRepo().save(tracker);
    }
    return offerRepo().findOne({ where: { id } });
};
export const rejectOfferService = async (sellerId, id) => {
    const offer = await offerRepo().findOne({ where: { id }, relations: { saleListing: true } });
    if (!offer)
        throw Object.assign(new Error("Offer not found"), { statusCode: 404 });
    if (offer.saleListing.sellerId !== sellerId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    await offerRepo().update(id, { status: OfferStatus.REJECTED });
    return offerRepo().findOne({ where: { id } });
};
export const counterOfferService = async (sellerId, id, counterAmount) => {
    const offer = await offerRepo().findOne({ where: { id }, relations: { saleListing: true } });
    if (!offer)
        throw Object.assign(new Error("Offer not found"), { statusCode: 404 });
    if (offer.saleListing.sellerId !== sellerId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    if (offer.status !== OfferStatus.PENDING)
        throw Object.assign(new Error("Can only counter pending offers"), { statusCode: 400 });
    await offerRepo().update(id, { status: OfferStatus.COUNTERED, counterAmount });
    return offerRepo().findOne({ where: { id } });
};
// ── Escrow ────────────────────────────────────────────────────────────────────
export const getEscrowService = async (offerId) => {
    const escrow = await escrowRepo().findOne({
        where: { offerId },
        relations: { offer: true, buyer: true, seller: true },
    });
    if (!escrow)
        throw Object.assign(new Error("Escrow not found"), { statusCode: 404 });
    return escrow;
};
export const depositEscrowService = async (buyerId, offerId, amount) => {
    const offer = await offerRepo().findOne({ where: { id: offerId, buyerId } });
    if (!offer)
        throw Object.assign(new Error("Offer not found"), { statusCode: 404 });
    if (offer.status !== OfferStatus.ACCEPTED)
        throw Object.assign(new Error("Offer must be accepted before depositing"), { statusCode: 400 });
    const existing = await escrowRepo().findOne({ where: { offerId } });
    if (existing)
        throw Object.assign(new Error("Escrow already exists for this offer"), { statusCode: 409 });
    const acceptedOffer = await offerRepo().findOne({ where: { id: offerId }, relations: { saleListing: true } });
    if (!acceptedOffer)
        throw Object.assign(new Error("Offer not found"), { statusCode: 404 });
    const escrow = escrowRepo().create({
        offerId,
        buyerId,
        sellerId: acceptedOffer.saleListing.sellerId,
        amount,
        status: EscrowStatus.FUNDED,
        fundedAt: new Date(),
    });
    return escrowRepo().save(escrow);
};
export const releaseEscrowService = async (sellerId, offerId) => {
    const escrow = await escrowRepo().findOne({ where: { offerId, sellerId } });
    if (!escrow)
        throw Object.assign(new Error("Escrow not found"), { statusCode: 404 });
    if (escrow.status !== EscrowStatus.CONDITIONS_MET && escrow.status !== EscrowStatus.FUNDED)
        throw Object.assign(new Error("Escrow is not in a releasable state"), { statusCode: 400 });
    await escrowRepo().update(escrow.id, { status: EscrowStatus.RELEASED, releasedAt: new Date() });
    return escrowRepo().findOne({ where: { id: escrow.id } });
};
export const getEscrowConditionsService = async (offerId) => {
    const escrow = await escrowRepo().findOne({ where: { offerId } });
    if (!escrow)
        throw Object.assign(new Error("Escrow not found"), { statusCode: 404 });
    return conditionRepo().find({ where: { escrowId: escrow.id } });
};
export const updateEscrowConditionService = async (offerId, conditionId, isMet) => {
    const escrow = await escrowRepo().findOne({ where: { offerId } });
    if (!escrow)
        throw Object.assign(new Error("Escrow not found"), { statusCode: 404 });
    const condition = await conditionRepo().findOne({ where: { id: conditionId, escrowId: escrow.id } });
    if (!condition)
        throw Object.assign(new Error("Condition not found"), { statusCode: 404 });
    await conditionRepo().update(conditionId, { isMet, ...(isMet && { metAt: new Date() }) });
    // Check if all conditions are met
    const unmet = await conditionRepo().count({ where: { escrowId: escrow.id, isMet: false } });
    if (unmet === 0 && escrow.status === EscrowStatus.FUNDED) {
        await escrowRepo().update(escrow.id, { status: EscrowStatus.CONDITIONS_MET });
    }
    return conditionRepo().findOne({ where: { id: conditionId } });
};
// ── Closing Tracker ────────────────────────────────────────────────────────────
export const getClosingTrackerService = async (offerId) => {
    const steps = await closingRepo().find({ where: { offerId }, order: { createdAt: "ASC" } });
    if (!steps.length)
        throw Object.assign(new Error("Closing tracker not found"), { statusCode: 404 });
    return steps;
};
export const updateClosingStepService = async (offerId, step, params) => {
    const tracker = await closingRepo().findOne({ where: { offerId, step } });
    if (!tracker)
        throw Object.assign(new Error("Closing step not found"), { statusCode: 404 });
    const update = { status: params.status };
    if (params.notes !== undefined)
        update["notes"] = params.notes;
    if (params.status === ClosingStepStatus.COMPLETED)
        update["completedAt"] = new Date();
    await closingRepo().update(tracker.id, update);
    return closingRepo().findOne({ where: { id: tracker.id } });
};
//# sourceMappingURL=sale-listing.service.js.map