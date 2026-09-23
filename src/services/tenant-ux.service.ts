import { AppDataSource } from "../data-source.ts";
import { Favourite } from "../entities/Favourite.ts";
import { WaitlistEntry } from "../entities/WaitlistEntry.ts";
import { PriceAlert } from "../entities/PriceAlert.ts";
import { Review } from "../entities/Review.ts";
import { Property } from "../entities/Property.ts";
import { Lease, LeaseStatus } from "../entities/Lease.ts";
import { ServiceRequest, ServiceType, ServiceStatus } from "../entities/ServiceRequest.ts";

const favRepo = () => AppDataSource.getRepository(Favourite);
const waitRepo = () => AppDataSource.getRepository(WaitlistEntry);
const alertRepo = () => AppDataSource.getRepository(PriceAlert);
const reviewRepo = () => AppDataSource.getRepository(Review);
const propRepo = () => AppDataSource.getRepository(Property);
const serviceRepo = () => AppDataSource.getRepository(ServiceRequest);

// ── Favourites ────────────────────────────────────────────────────────────────

export const listFavouritesService = async (tenantId: string, page: number, limit: number) => {
  const [data, total] = await favRepo().findAndCount({
    where: { tenantId },
    relations: { property: true },
    order: { createdAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
  });
  return { data, total };
};

export const addFavouriteService = async (tenantId: string, propertyId: string) => {
  const property = await propRepo().findOne({ where: { id: propertyId } });
  if (!property) throw Object.assign(new Error("Property not found"), { statusCode: 404 });

  const existing = await favRepo().findOne({ where: { tenantId, propertyId } });
  if (existing) throw Object.assign(new Error("Already in favourites"), { statusCode: 409 });

  const fav = favRepo().create({ tenantId, propertyId } as never) as unknown as Favourite;
  return favRepo().save(fav);
};

export const removeFavouriteService = async (tenantId: string, propertyId: string) => {
  const fav = await favRepo().findOne({ where: { tenantId, propertyId } });
  if (!fav) throw Object.assign(new Error("Favourite not found"), { statusCode: 404 });
  await favRepo().remove(fav);
};

// ── Waitlist ──────────────────────────────────────────────────────────────────

export const getWaitlistEntryService = async (tenantId: string, propertyId: string) => {
  const entry = await waitRepo().findOne({ where: { tenantId, propertyId } });
  if (!entry) throw Object.assign(new Error("Not on waitlist"), { statusCode: 404 });
  return entry;
};

export const joinWaitlistService = async (tenantId: string, propertyId: string) => {
  const property = await propRepo().findOne({ where: { id: propertyId } });
  if (!property) throw Object.assign(new Error("Property not found"), { statusCode: 404 });

  const existing = await waitRepo().findOne({ where: { tenantId, propertyId } });
  if (existing) throw Object.assign(new Error("Already on waitlist"), { statusCode: 409 });

  const count = await waitRepo().count({ where: { propertyId } });
  const entry = waitRepo().create({ tenantId, propertyId, position: count + 1 } as never) as unknown as WaitlistEntry;
  return waitRepo().save(entry);
};

export const leaveWaitlistService = async (tenantId: string, propertyId: string) => {
  const entry = await waitRepo().findOne({ where: { tenantId, propertyId } });
  if (!entry) throw Object.assign(new Error("Not on waitlist"), { statusCode: 404 });
  await waitRepo().remove(entry);
};

export const listPropertyWaitlistService = async (propertyId: string, landlordId: string) => {
  const property = await propRepo().findOne({ where: { id: propertyId } });
  if (!property) throw Object.assign(new Error("Property not found"), { statusCode: 404 });
  if (property.landlordId !== landlordId)
    throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  return waitRepo().find({
    where: { propertyId },
    order: { position: "ASC" },
    relations: { tenant: true },
  });
};

// ── Price Alerts ──────────────────────────────────────────────────────────────

export const listPriceAlertsService = (tenantId: string) =>
  alertRepo().find({
    where: { tenantId, isActive: true },
    relations: { property: true },
    order: { createdAt: "DESC" },
  });

export const createPriceAlertService = async (
  tenantId: string,
  params: { propertyId: string; targetPrice?: number | undefined },
) => {
  const property = await propRepo().findOne({ where: { id: params.propertyId } });
  if (!property) throw Object.assign(new Error("Property not found"), { statusCode: 404 });

  const existing = await alertRepo().findOne({
    where: { tenantId, propertyId: params.propertyId, isActive: true },
  });
  if (existing) throw Object.assign(new Error("Price alert already exists for this property"), { statusCode: 409 });

  const alert = alertRepo().create({
    tenantId,
    propertyId: params.propertyId,
    isActive: true,
    ...(params.targetPrice !== undefined && { targetPrice: params.targetPrice }),
  } as never) as unknown as PriceAlert;
  return alertRepo().save(alert);
};

export const deletePriceAlertService = async (id: string, tenantId: string) => {
  const alert = await alertRepo().findOne({ where: { id, tenantId } });
  if (!alert) throw Object.assign(new Error("Price alert not found"), { statusCode: 404 });
  await alertRepo().remove(alert);
};

// ── Reviews ───────────────────────────────────────────────────────────────────

export const listReviewsService = async (propertyId: string, page: number, limit: number) => {
  const [data, total] = await reviewRepo().findAndCount({
    where: { propertyId },
    relations: { tenant: true },
    order: { createdAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
  });
  const avgRating =
    data.length > 0
      ? data.reduce((sum, r) => sum + r.rating, 0) / data.length
      : null;
  return { data, total, avgRating };
};

export const createReviewService = async (
  tenantId: string,
  propertyId: string,
  params: { rating: number; content?: string | undefined },
) => {
  // Must have a past or current lease on the property
  const lease = await AppDataSource.getRepository(Lease).findOne({
    where: [
      { tenantId, propertyId, status: LeaseStatus.ACTIVE },
      { tenantId, propertyId, status: LeaseStatus.EXPIRED },
      { tenantId, propertyId, status: LeaseStatus.TERMINATED },
    ],
  });
  if (!lease)
    throw Object.assign(new Error("You must have a lease on this property to leave a review"), { statusCode: 403 });

  const existing = await reviewRepo().findOne({ where: { tenantId, propertyId } });
  if (existing) throw Object.assign(new Error("You have already reviewed this property"), { statusCode: 409 });

  const property = await propRepo().findOne({ where: { id: propertyId } });
  if (!property) throw Object.assign(new Error("Property not found"), { statusCode: 404 });

  const review = reviewRepo().create({
    tenantId,
    propertyId,
    rating: params.rating,
    isVerified: true,
    ...(params.content !== undefined && { content: params.content }),
  } as never) as unknown as Review;
  return reviewRepo().save(review);
};

export const updateReviewService = async (
  tenantId: string,
  propertyId: string,
  reviewId: string,
  params: { rating?: number | undefined; content?: string | undefined },
) => {
  const review = await reviewRepo().findOne({ where: { id: reviewId, tenantId, propertyId } });
  if (!review) throw Object.assign(new Error("Review not found"), { statusCode: 404 });

  const update: Record<string, unknown> = {};
  if (params.rating !== undefined) update["rating"] = params.rating;
  if (params.content !== undefined) update["content"] = params.content;
  await reviewRepo().update(reviewId, update as never);
  return reviewRepo().findOne({ where: { id: reviewId } });
};

export const deleteReviewService = async (
  tenantId: string,
  propertyId: string,
  reviewId: string,
  isAdmin: boolean,
) => {
  const where = isAdmin ? { id: reviewId, propertyId } : { id: reviewId, tenantId, propertyId };
  const review = await reviewRepo().findOne({ where });
  if (!review) throw Object.assign(new Error("Review not found"), { statusCode: 404 });
  await reviewRepo().remove(review);
};

// ── On-demand Services ────────────────────────────────────────────────────────

export const listServiceTypesService = () =>
  Object.values(ServiceType).map((type) => ({ type }));

export const createServiceRequestService = async (
  tenantId: string,
  params: { type: ServiceType; description: string },
) => {
  const request = serviceRepo().create({
    tenantId,
    type: params.type,
    description: params.description,
    status: ServiceStatus.PENDING,
  } as never) as unknown as ServiceRequest;
  return serviceRepo().save(request);
};

export const listServiceRequestsService = async (
  tenantId: string,
  page: number,
  limit: number,
) => {
  const [data, total] = await serviceRepo().findAndCount({
    where: { tenantId },
    order: { createdAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
  });
  return { data, total };
};

export const getServiceRequestService = async (id: string, userId: string, isAdmin: boolean) => {
  const request = await serviceRepo().findOne({ where: { id } });
  if (!request) throw Object.assign(new Error("Service request not found"), { statusCode: 404 });
  if (!isAdmin && request.tenantId !== userId)
    throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  return request;
};

export const patchServiceStatusService = async (id: string, status: ServiceStatus) => {
  const request = await serviceRepo().findOne({ where: { id } });
  if (!request) throw Object.assign(new Error("Service request not found"), { statusCode: 404 });
  await serviceRepo().update(id, { status } as never);
  return serviceRepo().findOne({ where: { id } });
};
