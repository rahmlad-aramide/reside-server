import { AppDataSource } from "../data-source.ts";
import { SaleListing, SaleListingStatus } from "../entities/SaleListing.ts";
import { PurchaseOffer, OfferStatus } from "../entities/PurchaseOffer.ts";
import { Escrow, EscrowStatus } from "../entities/Escrow.ts";
import { EscrowCondition } from "../entities/EscrowCondition.ts";
import { ClosingTracker, ClosingStep, ClosingStepStatus } from "../entities/ClosingTracker.ts";
import { InspectionBooking, InspectionBookingStatus } from "../entities/InspectionBooking.ts";
import { ComparableSale } from "../entities/ComparableSale.ts";
import { Property } from "../entities/Property.ts";
import { UserRole } from "../entities/User.ts";
import { In } from "typeorm";

const listingRepo = () => AppDataSource.getRepository(SaleListing);
const offerRepo = () => AppDataSource.getRepository(PurchaseOffer);
const escrowRepo = () => AppDataSource.getRepository(Escrow);
const conditionRepo = () => AppDataSource.getRepository(EscrowCondition);
const closingRepo = () => AppDataSource.getRepository(ClosingTracker);
const bookingRepo = () => AppDataSource.getRepository(InspectionBooking);

// ── Sale Listings ─────────────────────────────────────────────────────────────

export const listSaleListingsService = async (page: number, limit: number) => {
  const [data, total] = await listingRepo().findAndCount({
    where: { status: SaleListingStatus.ACTIVE },
    relations: { property: true, seller: true },
    order: { createdAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
  });
  return { data, total };
};

/** Seller view: all of the seller's listings (any status) with live offer figures. */
export const listMySaleListingsService = async (sellerId: string, page: number, limit: number) => {
  const [data, total] = await listingRepo().findAndCount({
    where: { sellerId },
    relations: { property: true },
    order: { createdAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
  });
  const offers = data.length ? await offerRepo().find({ where: { saleListingId: In(data.map((l) => l.id)) } }) : [];
  for (const l of data) {
    const mine = offers.filter((o) => o.saleListingId === l.id);
    const open = mine.filter((o) => o.status === OfferStatus.PENDING || o.status === OfferStatus.COUNTERED);
    const accepted = mine.find((o) => o.status === OfferStatus.ACCEPTED);
    Object.assign(l, {
      offerCount: open.length,
      bestOffer: open.length ? Math.max(...open.map((o) => Number(o.offerAmount))) : null,
      acceptedOffer: accepted ? { id: accepted.id, amount: Number(accepted.offerAmount), buyerId: accepted.buyerId, updatedAt: accepted.updatedAt } : null,
    });
  }
  return { data, total };
};

/** Every offer received across the seller's listings, newest first. */
export const listMyReceivedOffersService = async (sellerId: string, page: number, limit: number) => {
  const [data, total] = await offerRepo()
    .createQueryBuilder("o")
    .innerJoinAndSelect("o.saleListing", "l", "l.sellerId = :sellerId", { sellerId })
    .innerJoinAndSelect("l.property", "property")
    .leftJoinAndSelect("o.buyer", "buyer")
    .orderBy("o.createdAt", "DESC")
    .skip((page - 1) * limit)
    .take(limit)
    .getManyAndCount();
  return { data, total };
};

export const getSaleListingService = async (id: string) => {
  const listing = await listingRepo().findOne({
    where: { id },
    relations: { property: true, seller: true },
  });
  if (!listing) throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });
  return listing;
};

export const getComparableSalesService = async (id: string) => {
  const listing = await listingRepo().findOne({ where: { id }, relations: { property: true } });
  if (!listing) throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });

  const property = listing.property;
  return AppDataSource.getRepository(ComparableSale).createQueryBuilder("cs")
    .where("cs.state = :state", { state: property.state })
    .andWhere("cs.lga = :lga", { lga: property.lga })
    .orderBy("cs.soldAt", "DESC")
    .limit(10)
    .getMany();
};

export const getMarketValueService = async (id: string) => {
  const listing = await listingRepo().findOne({ where: { id }, relations: { property: true } });
  if (!listing) throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });

  const comps = await AppDataSource.getRepository(ComparableSale)
    .createQueryBuilder("cs")
    .select("AVG(cs.salePrice)", "avgPrice")
    .where("cs.state = :state", { state: listing.property.state })
    .getRawOne() as { avgPrice: string | null };

  return { estimatedValue: comps.avgPrice ? Math.round(Number(comps.avgPrice)) : null, currency: "NGN (kobo)" };
};

export const getAreaInsightsService = async (id: string) => {
  const listing = await listingRepo().findOne({ where: { id }, relations: { property: true } });
  if (!listing) throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });

  const totalInArea = await listingRepo().count({ where: { status: SaleListingStatus.ACTIVE } });
  return { state: listing.property.state, lga: listing.property.lga, activeListings: totalInArea };
};

export const createSaleListingService = async (
  sellerId: string,
  params: {
    propertyId: string;
    askingPrice: number;
    negotiable?: boolean;
    legalDocuments?: { type: string; url: string; key: string }[];
    sellerNote?: string;
  },
) => {
  const property = await AppDataSource.getRepository(Property).findOne({ where: { id: params.propertyId, landlordId: sellerId } });
  if (!property) throw Object.assign(new Error("Property not found or not owned by you"), { statusCode: 404 });

  const listing = listingRepo().create({
    propertyId: params.propertyId,
    sellerId,
    askingPrice: params.askingPrice,
    status: SaleListingStatus.DRAFT,
    ...(params.negotiable !== undefined && { negotiable: params.negotiable }),
    ...(params.legalDocuments !== undefined && { legalDocuments: params.legalDocuments }),
    ...(params.sellerNote !== undefined && { sellerNote: params.sellerNote }),
  } as never) as unknown as SaleListing;
  return listingRepo().save(listing);
};

export const updateSaleListingService = async (
  sellerId: string,
  id: string,
  params: Partial<Pick<SaleListing, "askingPrice" | "negotiable" | "legalDocuments" | "sellerNote">>,
) => {
  const listing = await listingRepo().findOne({ where: { id, sellerId } });
  if (!listing) throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });
  await listingRepo().update(id, params as never);
  return listingRepo().findOne({ where: { id }, relations: { property: true, seller: true } });
};

export const deleteSaleListingService = async (sellerId: string, id: string) => {
  const listing = await listingRepo().findOne({ where: { id, sellerId } });
  if (!listing) throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });
  await listingRepo().softDelete(id);
};

export const patchSaleListingStatusService = async (sellerId: string, id: string, status: SaleListingStatus) => {
  const listing = await listingRepo().findOne({ where: { id, sellerId } });
  if (!listing) throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });
  await listingRepo().update(id, { status } as never);
  return listingRepo().findOne({ where: { id }, relations: { property: true, seller: true } });
};

export const listSaleListingOffersService = async (sellerId: string, id: string, page: number, limit: number) => {
  const listing = await listingRepo().findOne({ where: { id, sellerId } });
  if (!listing) throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });

  const [data, total] = await offerRepo().findAndCount({
    where: { saleListingId: id },
    relations: { buyer: true },
    order: { createdAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
  });
  return { data, total };
};

export const moderateSaleListingService = async (id: string, status: SaleListingStatus) => {
  const listing = await listingRepo().findOne({ where: { id } });
  if (!listing) throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });
  await listingRepo().update(id, { status } as never);
  return listingRepo().findOne({ where: { id }, relations: { property: true, seller: true } });
};

// ── Inspection Bookings ────────────────────────────────────────────────────────

export const createInspectionBookingService = async (
  buyerId: string,
  saleListingId: string,
  params: { scheduledAt: Date; notes?: string; scope?: string[]; inspector?: string },
) => {
  const listing = await listingRepo().findOne({ where: { id: saleListingId } });
  if (!listing) throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });

  const booking = bookingRepo().create({
    propertyId: listing.propertyId,
    buyerId,
    scheduledAt: params.scheduledAt,
    status: InspectionBookingStatus.PENDING,
    ...(params.notes !== undefined && { notes: params.notes }),
    ...(params.scope !== undefined && { scope: params.scope }),
    ...(params.inspector !== undefined && { inspector: params.inspector }),
  } as never) as unknown as InspectionBooking;
  return bookingRepo().save(booking);
};

export const listMyInspectionBookingsService = async (buyerId: string) =>
  bookingRepo().find({ where: { buyerId }, relations: { property: true }, order: { scheduledAt: "DESC" }, take: 50 });

export const cancelInspectionBookingService = async (buyerId: string, id: string) => {
  const booking = await bookingRepo().findOne({ where: { id, buyerId } });
  if (!booking) throw Object.assign(new Error("Booking not found"), { statusCode: 404 });
  if (booking.status === InspectionBookingStatus.COMPLETED || booking.status === InspectionBookingStatus.CANCELLED)
    throw Object.assign(new Error("Booking can no longer be cancelled"), { statusCode: 400 });
  await bookingRepo().update(id, { status: InspectionBookingStatus.CANCELLED } as never);
  return bookingRepo().findOne({ where: { id } });
};

export const listInspectionBookingsService = async (
  saleListingId: string,
  userId: string,
  userRole: string,
  page: number,
  limit: number,
) => {
  const listing = await listingRepo().findOne({ where: { id: saleListingId } });
  if (!listing) throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });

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

export const listOffersService = async (buyerId: string, page: number, limit: number) => {
  const [data, total] = await offerRepo().findAndCount({
    where: { buyerId },
    relations: { saleListing: { property: true } },
    order: { createdAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
  });
  return { data, total };
};

export const getOfferService = async (id: string) => {
  const offer = await offerRepo().findOne({
    where: { id },
    relations: { saleListing: { property: true }, buyer: true },
  });
  if (!offer) throw Object.assign(new Error("Offer not found"), { statusCode: 404 });
  return offer;
};

export const createOfferService = async (
  buyerId: string,
  saleListingId: string,
  params: { offerAmount: number; message?: string; expiresAt?: Date; offerType?: string; preferredClosing?: string; depositAmount?: number },
) => {
  const listing = await listingRepo().findOne({ where: { id: saleListingId } });
  if (!listing) throw Object.assign(new Error("Sale listing not found"), { statusCode: 404 });
  if (listing.status !== SaleListingStatus.ACTIVE) throw Object.assign(new Error("Listing is not active"), { statusCode: 400 });

  const offer = offerRepo().create({
    saleListingId,
    buyerId,
    offerAmount: params.offerAmount,
    status: OfferStatus.PENDING,
    ...(params.message !== undefined && { message: params.message }),
    ...(params.expiresAt !== undefined && { expiresAt: params.expiresAt }),
    ...(params.offerType !== undefined && { offerType: params.offerType }),
    ...(params.preferredClosing !== undefined && { preferredClosing: params.preferredClosing }),
    ...(params.depositAmount !== undefined && { depositAmount: params.depositAmount }),
  } as never) as unknown as PurchaseOffer;
  return offerRepo().save(offer);
};

export const withdrawOfferService = async (buyerId: string, id: string) => {
  const offer = await offerRepo().findOne({ where: { id, buyerId } });
  if (!offer) throw Object.assign(new Error("Offer not found"), { statusCode: 404 });
  if (offer.status !== OfferStatus.PENDING && offer.status !== OfferStatus.COUNTERED)
    throw Object.assign(new Error("Only pending or countered offers can be withdrawn"), { statusCode: 400 });
  await offerRepo().update(id, { status: OfferStatus.WITHDRAWN } as never);
  return offerRepo().findOne({ where: { id } });
};

export const acceptOfferService = async (sellerId: string, id: string) => {
  const offer = await offerRepo().findOne({ where: { id }, relations: { saleListing: true } });
  if (!offer) throw Object.assign(new Error("Offer not found"), { statusCode: 404 });
  if (offer.saleListing.sellerId !== sellerId) throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  if (offer.status !== OfferStatus.PENDING && offer.status !== OfferStatus.COUNTERED)
    throw Object.assign(new Error("Offer cannot be accepted in its current state"), { statusCode: 400 });

  const alreadyAccepted = await offerRepo().count({ where: { saleListingId: offer.saleListingId, status: OfferStatus.ACCEPTED } });
  if (alreadyAccepted > 0) throw Object.assign(new Error("Another offer on this listing has already been accepted"), { statusCode: 409 });

  await offerRepo().update(id, { status: OfferStatus.ACCEPTED } as never);
  await listingRepo().update(offer.saleListingId, { status: SaleListingStatus.UNDER_OFFER } as never);

  // Auto-create closing tracker steps
  const steps = Object.values(ClosingStep);
  for (const step of steps) {
    const tracker = closingRepo().create({
      offerId: id,
      step,
      status: step === ClosingStep.OFFER_ACCEPTED ? ClosingStepStatus.COMPLETED : ClosingStepStatus.PENDING,
      ...(step === ClosingStep.OFFER_ACCEPTED && { completedAt: new Date() }),
    } as never) as unknown as ClosingTracker;
    await closingRepo().save(tracker);
  }

  return offerRepo().findOne({ where: { id } });
};

export const rejectOfferService = async (sellerId: string, id: string) => {
  const offer = await offerRepo().findOne({ where: { id }, relations: { saleListing: true } });
  if (!offer) throw Object.assign(new Error("Offer not found"), { statusCode: 404 });
  if (offer.saleListing.sellerId !== sellerId) throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  await offerRepo().update(id, { status: OfferStatus.REJECTED } as never);
  return offerRepo().findOne({ where: { id } });
};

export const counterOfferService = async (sellerId: string, id: string, counterAmount: number) => {
  const offer = await offerRepo().findOne({ where: { id }, relations: { saleListing: true } });
  if (!offer) throw Object.assign(new Error("Offer not found"), { statusCode: 404 });
  if (offer.saleListing.sellerId !== sellerId) throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  if (offer.status !== OfferStatus.PENDING) throw Object.assign(new Error("Can only counter pending offers"), { statusCode: 400 });
  await offerRepo().update(id, { status: OfferStatus.COUNTERED, counterAmount } as never);
  return offerRepo().findOne({ where: { id } });
};

// ── Escrow ────────────────────────────────────────────────────────────────────

export const getEscrowService = async (offerId: string) => {
  const escrow = await escrowRepo().findOne({
    where: { offerId },
    relations: { offer: true, buyer: true, seller: true },
  });
  if (!escrow) throw Object.assign(new Error("Escrow not found"), { statusCode: 404 });
  return escrow;
};

export const depositEscrowService = async (buyerId: string, offerId: string, amount: number) => {
  const offer = await offerRepo().findOne({ where: { id: offerId, buyerId } });
  if (!offer) throw Object.assign(new Error("Offer not found"), { statusCode: 404 });
  if (offer.status !== OfferStatus.ACCEPTED) throw Object.assign(new Error("Offer must be accepted before depositing"), { statusCode: 400 });

  if (!Number.isFinite(amount) || amount <= 0) throw Object.assign(new Error("amount must be a positive number"), { statusCode: 422 });

  const existing = await escrowRepo().findOne({ where: { offerId } });
  if (existing) throw Object.assign(new Error("Escrow already exists for this offer"), { statusCode: 409 });

  const acceptedOffer = await offerRepo().findOne({ where: { id: offerId }, relations: { saleListing: true } });
  if (!acceptedOffer) throw Object.assign(new Error("Offer not found"), { statusCode: 404 });

  const escrow = escrowRepo().create({
    offerId,
    buyerId,
    sellerId: acceptedOffer.saleListing.sellerId,
    amount,
    status: EscrowStatus.FUNDED,
    fundedAt: new Date(),
  } as never) as unknown as Escrow;
  const saved = await escrowRepo().save(escrow);

  // Default release conditions; the deposit itself is already satisfied.
  const defaults = ["10% Deposit", "Title Verification", "Building Inspection", "Balance Payment", "Title Deed Transfer"];
  for (const [i, description] of defaults.entries()) {
    await conditionRepo().save(conditionRepo().create({
      escrowId: saved.id,
      description,
      isMet: i === 0,
      ...(i === 0 && { metAt: new Date() }),
    } as never) as never);
  }
  return saved;
};

export const releaseEscrowService = async (sellerId: string, offerId: string) => {
  const escrow = await escrowRepo().findOne({ where: { offerId, sellerId } });
  if (!escrow) throw Object.assign(new Error("Escrow not found"), { statusCode: 404 });
  if (escrow.status !== EscrowStatus.CONDITIONS_MET && escrow.status !== EscrowStatus.FUNDED)
    throw Object.assign(new Error("Escrow is not in a releasable state"), { statusCode: 400 });

  await escrowRepo().update(escrow.id, { status: EscrowStatus.RELEASED, releasedAt: new Date() } as never);
  return escrowRepo().findOne({ where: { id: escrow.id } });
};

export const getEscrowConditionsService = async (offerId: string) => {
  const escrow = await escrowRepo().findOne({ where: { offerId } });
  if (!escrow) throw Object.assign(new Error("Escrow not found"), { statusCode: 404 });
  return conditionRepo().find({ where: { escrowId: escrow.id } });
};

export const updateEscrowConditionService = async (offerId: string, conditionId: string, isMet: boolean) => {
  const escrow = await escrowRepo().findOne({ where: { offerId } });
  if (!escrow) throw Object.assign(new Error("Escrow not found"), { statusCode: 404 });

  const condition = await conditionRepo().findOne({ where: { id: conditionId, escrowId: escrow.id } });
  if (!condition) throw Object.assign(new Error("Condition not found"), { statusCode: 404 });

  await conditionRepo().update(conditionId, { isMet, ...(isMet && { metAt: new Date() }) } as never);

  // Check if all conditions are met
  const unmet = await conditionRepo().count({ where: { escrowId: escrow.id, isMet: false } });
  if (unmet === 0 && escrow.status === EscrowStatus.FUNDED) {
    await escrowRepo().update(escrow.id, { status: EscrowStatus.CONDITIONS_MET } as never);
  }

  return conditionRepo().findOne({ where: { id: conditionId } });
};

// ── Closing Tracker ────────────────────────────────────────────────────────────

export const getClosingTrackerService = async (offerId: string) => {
  const steps = await closingRepo().find({ where: { offerId }, order: { createdAt: "ASC" } });
  if (!steps.length) throw Object.assign(new Error("Closing tracker not found"), { statusCode: 404 });
  return steps;
};

export const updateClosingStepService = async (
  offerId: string,
  step: ClosingStep,
  params: { status: ClosingStepStatus; notes?: string },
) => {
  const tracker = await closingRepo().findOne({ where: { offerId, step } });
  if (!tracker) throw Object.assign(new Error("Closing step not found"), { statusCode: 404 });

  const update: Record<string, unknown> = { status: params.status };
  if (params.notes !== undefined) update["notes"] = params.notes;
  if (params.status === ClosingStepStatus.COMPLETED) update["completedAt"] = new Date();

  await closingRepo().update(tracker.id, update as never);
  return closingRepo().findOne({ where: { id: tracker.id } });
};
