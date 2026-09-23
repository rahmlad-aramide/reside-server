import { AppDataSource } from "../data-source.js";
import { Favourite } from "../entities/Favourite.js";
import { WaitlistEntry } from "../entities/WaitlistEntry.js";
import { PriceAlert } from "../entities/PriceAlert.js";
import { Review } from "../entities/Review.js";
import { Property } from "../entities/Property.js";
import { Lease, LeaseStatus } from "../entities/Lease.js";
import { ServiceRequest, ServiceType, ServiceStatus } from "../entities/ServiceRequest.js";
const favRepo = () => AppDataSource.getRepository(Favourite);
const waitRepo = () => AppDataSource.getRepository(WaitlistEntry);
const alertRepo = () => AppDataSource.getRepository(PriceAlert);
const reviewRepo = () => AppDataSource.getRepository(Review);
const propRepo = () => AppDataSource.getRepository(Property);
const serviceRepo = () => AppDataSource.getRepository(ServiceRequest);
// ── Favourites ────────────────────────────────────────────────────────────────
export const listFavouritesService = async (tenantId, page, limit) => {
    const [data, total] = await favRepo().findAndCount({
        where: { tenantId },
        relations: { property: true },
        order: { createdAt: "DESC" },
        skip: (page - 1) * limit,
        take: limit,
    });
    return { data, total };
};
export const addFavouriteService = async (tenantId, propertyId) => {
    const property = await propRepo().findOne({ where: { id: propertyId } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    const existing = await favRepo().findOne({ where: { tenantId, propertyId } });
    if (existing)
        throw Object.assign(new Error("Already in favourites"), { statusCode: 409 });
    const fav = favRepo().create({ tenantId, propertyId });
    return favRepo().save(fav);
};
export const removeFavouriteService = async (tenantId, propertyId) => {
    const fav = await favRepo().findOne({ where: { tenantId, propertyId } });
    if (!fav)
        throw Object.assign(new Error("Favourite not found"), { statusCode: 404 });
    await favRepo().remove(fav);
};
// ── Waitlist ──────────────────────────────────────────────────────────────────
export const getWaitlistEntryService = async (tenantId, propertyId) => {
    const entry = await waitRepo().findOne({ where: { tenantId, propertyId } });
    if (!entry)
        throw Object.assign(new Error("Not on waitlist"), { statusCode: 404 });
    return entry;
};
export const joinWaitlistService = async (tenantId, propertyId) => {
    const property = await propRepo().findOne({ where: { id: propertyId } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    const existing = await waitRepo().findOne({ where: { tenantId, propertyId } });
    if (existing)
        throw Object.assign(new Error("Already on waitlist"), { statusCode: 409 });
    const count = await waitRepo().count({ where: { propertyId } });
    const entry = waitRepo().create({ tenantId, propertyId, position: count + 1 });
    return waitRepo().save(entry);
};
export const leaveWaitlistService = async (tenantId, propertyId) => {
    const entry = await waitRepo().findOne({ where: { tenantId, propertyId } });
    if (!entry)
        throw Object.assign(new Error("Not on waitlist"), { statusCode: 404 });
    await waitRepo().remove(entry);
};
export const listPropertyWaitlistService = async (propertyId, landlordId) => {
    const property = await propRepo().findOne({ where: { id: propertyId } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    if (property.landlordId !== landlordId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    return waitRepo().find({
        where: { propertyId },
        order: { position: "ASC" },
        relations: { tenant: true },
    });
};
// ── Price Alerts ──────────────────────────────────────────────────────────────
export const listPriceAlertsService = (tenantId) => alertRepo().find({
    where: { tenantId, isActive: true },
    relations: { property: true },
    order: { createdAt: "DESC" },
});
export const createPriceAlertService = async (tenantId, params) => {
    const property = await propRepo().findOne({ where: { id: params.propertyId } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    const existing = await alertRepo().findOne({
        where: { tenantId, propertyId: params.propertyId, isActive: true },
    });
    if (existing)
        throw Object.assign(new Error("Price alert already exists for this property"), { statusCode: 409 });
    const alert = alertRepo().create({
        tenantId,
        propertyId: params.propertyId,
        isActive: true,
        ...(params.targetPrice !== undefined && { targetPrice: params.targetPrice }),
    });
    return alertRepo().save(alert);
};
export const deletePriceAlertService = async (id, tenantId) => {
    const alert = await alertRepo().findOne({ where: { id, tenantId } });
    if (!alert)
        throw Object.assign(new Error("Price alert not found"), { statusCode: 404 });
    await alertRepo().remove(alert);
};
// ── Reviews ───────────────────────────────────────────────────────────────────
export const listReviewsService = async (propertyId, page, limit) => {
    const [data, total] = await reviewRepo().findAndCount({
        where: { propertyId },
        relations: { tenant: true },
        order: { createdAt: "DESC" },
        skip: (page - 1) * limit,
        take: limit,
    });
    const avgRating = data.length > 0
        ? data.reduce((sum, r) => sum + r.rating, 0) / data.length
        : null;
    return { data, total, avgRating };
};
export const createReviewService = async (tenantId, propertyId, params) => {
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
    if (existing)
        throw Object.assign(new Error("You have already reviewed this property"), { statusCode: 409 });
    const property = await propRepo().findOne({ where: { id: propertyId } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    const review = reviewRepo().create({
        tenantId,
        propertyId,
        rating: params.rating,
        isVerified: true,
        ...(params.content !== undefined && { content: params.content }),
    });
    return reviewRepo().save(review);
};
export const updateReviewService = async (tenantId, propertyId, reviewId, params) => {
    const review = await reviewRepo().findOne({ where: { id: reviewId, tenantId, propertyId } });
    if (!review)
        throw Object.assign(new Error("Review not found"), { statusCode: 404 });
    const update = {};
    if (params.rating !== undefined)
        update["rating"] = params.rating;
    if (params.content !== undefined)
        update["content"] = params.content;
    await reviewRepo().update(reviewId, update);
    return reviewRepo().findOne({ where: { id: reviewId } });
};
export const deleteReviewService = async (tenantId, propertyId, reviewId, isAdmin) => {
    const where = isAdmin ? { id: reviewId, propertyId } : { id: reviewId, tenantId, propertyId };
    const review = await reviewRepo().findOne({ where });
    if (!review)
        throw Object.assign(new Error("Review not found"), { statusCode: 404 });
    await reviewRepo().remove(review);
};
// ── On-demand Services ────────────────────────────────────────────────────────
export const listServiceTypesService = () => Object.values(ServiceType).map((type) => ({ type }));
export const createServiceRequestService = async (tenantId, params) => {
    const request = serviceRepo().create({
        tenantId,
        type: params.type,
        description: params.description,
        status: ServiceStatus.PENDING,
    });
    return serviceRepo().save(request);
};
export const listServiceRequestsService = async (tenantId, page, limit) => {
    const [data, total] = await serviceRepo().findAndCount({
        where: { tenantId },
        order: { createdAt: "DESC" },
        skip: (page - 1) * limit,
        take: limit,
    });
    return { data, total };
};
export const getServiceRequestService = async (id, userId, isAdmin) => {
    const request = await serviceRepo().findOne({ where: { id } });
    if (!request)
        throw Object.assign(new Error("Service request not found"), { statusCode: 404 });
    if (!isAdmin && request.tenantId !== userId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    return request;
};
export const patchServiceStatusService = async (id, status) => {
    const request = await serviceRepo().findOne({ where: { id } });
    if (!request)
        throw Object.assign(new Error("Service request not found"), { statusCode: 404 });
    await serviceRepo().update(id, { status });
    return serviceRepo().findOne({ where: { id } });
};
//# sourceMappingURL=tenant-ux.service.js.map