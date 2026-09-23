import { AppDataSource } from "../data-source.js";
import { Property, PropertyStatus, PropertyPurpose, PropertyType } from "../entities/Property.js";
import { PropertyPhoto } from "../entities/PropertyPhoto.js";
import { FloorPlan, FloorPlanType } from "../entities/FloorPlan.js";
import { PropertyUnit, UnitStatus, UnitType } from "../entities/PropertyUnit.js";
import { PriceHistory } from "../entities/PriceHistory.js";
import { UserRole } from "../entities/User.js";
import { deleteFile } from "../utils/supabase.utils.js";
const propertyRepo = () => AppDataSource.getRepository(Property);
const photoRepo = () => AppDataSource.getRepository(PropertyPhoto);
const floorPlanRepo = () => AppDataSource.getRepository(FloorPlan);
const unitRepo = () => AppDataSource.getRepository(PropertyUnit);
const priceHistoryRepo = () => AppDataSource.getRepository(PriceHistory);
// ── Allowed status transitions per role ──────────────────────────────────────
const LANDLORD_TRANSITIONS = {
    [PropertyStatus.DRAFT]: [PropertyStatus.PENDING_REVIEW],
    [PropertyStatus.PENDING_REVIEW]: [PropertyStatus.DRAFT],
    [PropertyStatus.PUBLISHED]: [PropertyStatus.ARCHIVED],
    [PropertyStatus.RENTED]: [PropertyStatus.PUBLISHED],
};
const ADMIN_TRANSITIONS = {
    [PropertyStatus.PENDING_REVIEW]: [PropertyStatus.PUBLISHED, PropertyStatus.DRAFT],
    [PropertyStatus.PUBLISHED]: [PropertyStatus.ARCHIVED, PropertyStatus.FOR_SALE],
    [PropertyStatus.FOR_SALE]: [PropertyStatus.SOLD, PropertyStatus.ARCHIVED],
    [PropertyStatus.RENTED]: [PropertyStatus.PUBLISHED],
    [PropertyStatus.DRAFT]: [PropertyStatus.PUBLISHED, PropertyStatus.ARCHIVED],
    [PropertyStatus.ARCHIVED]: [PropertyStatus.PUBLISHED],
};
// Published statuses visible to the public
const VISIBLE_STATUSES = [
    PropertyStatus.PUBLISHED,
    PropertyStatus.RENTED,
    PropertyStatus.FOR_SALE,
    PropertyStatus.SOLD,
];
export const listPropertiesService = async (opts) => {
    const qb = propertyRepo()
        .createQueryBuilder("p")
        .leftJoinAndSelect("p.landlord", "landlord")
        .where("p.status IN (:...statuses)", { statuses: VISIBLE_STATUSES });
    if (opts.type)
        qb.andWhere("p.type = :type", { type: opts.type });
    if (opts.purpose)
        qb.andWhere("p.purpose = :purpose", { purpose: opts.purpose });
    if (opts.state)
        qb.andWhere("LOWER(p.state) = LOWER(:state)", { state: opts.state });
    if (opts.lga)
        qb.andWhere("LOWER(p.lga) = LOWER(:lga)", { lga: opts.lga });
    if (opts.minPrice !== undefined)
        qb.andWhere("p.basePrice >= :minPrice", { minPrice: opts.minPrice });
    if (opts.maxPrice !== undefined)
        qb.andWhere("p.basePrice <= :maxPrice", { maxPrice: opts.maxPrice });
    if (opts.amenities) {
        const list = Array.isArray(opts.amenities) ? opts.amenities : [opts.amenities];
        qb.andWhere("p.amenities @> :amenities", { amenities: JSON.stringify(list) });
    }
    const sortCol = ["createdAt", "basePrice", "availableFrom"].includes(opts.sort)
        ? `p.${opts.sort}`
        : "p.createdAt";
    qb.orderBy(sortCol, opts.order.toUpperCase());
    const [data, total] = await qb
        .skip((opts.page - 1) * opts.limit)
        .take(opts.limit)
        .getManyAndCount();
    return { data, total };
};
export const listFeaturedService = async (limit = 10) => {
    return propertyRepo().find({
        where: { isFeatured: true, status: PropertyStatus.PUBLISHED },
        take: limit,
        order: { createdAt: "DESC" },
    });
};
export const listNewService = async (limit = 20) => {
    return propertyRepo().find({
        where: { status: PropertyStatus.PUBLISHED },
        take: limit,
        order: { createdAt: "DESC" },
    });
};
export const listMyPropertiesService = async (landlordId, page, limit) => {
    const [data, total] = await propertyRepo().findAndCount({
        where: { landlordId },
        skip: (page - 1) * limit,
        take: limit,
        order: { createdAt: "DESC" },
        withDeleted: false,
    });
    return { data, total };
};
// ── Single property ───────────────────────────────────────────────────────────
export const getPropertyService = async (id, requesterId, requesterRole) => {
    const property = await propertyRepo().findOne({
        where: { id },
        relations: { landlord: true },
    });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    const isVisible = VISIBLE_STATUSES.includes(property.status);
    const isOwner = property.landlordId === requesterId;
    const isAdmin = requesterRole === UserRole.ADMIN;
    if (!isVisible && !isOwner && !isAdmin) {
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    }
    return property;
};
export const createPropertyService = async (landlordId, data) => {
    const property = propertyRepo().create({
        landlordId,
        ...data,
        status: PropertyStatus.DRAFT,
    });
    return propertyRepo().save(property);
};
// ── Update ────────────────────────────────────────────────────────────────────
export const updatePropertyService = async (id, requesterId, requesterRole, data) => {
    const property = await getPropertyService(id, requesterId, requesterRole);
    const isOwner = property.landlordId === requesterId;
    const isAdmin = requesterRole === UserRole.ADMIN;
    if (!isOwner && !isAdmin)
        throw Object.assign(new Error("Forbidden"), { statusCode: 403 });
    // Track price change
    if (data.basePrice !== undefined && Number(property.basePrice) !== data.basePrice) {
        const histEntry = priceHistoryRepo().create({
            propertyId: id,
            oldPrice: Number(property.basePrice),
            newPrice: data.basePrice,
        });
        await priceHistoryRepo().save(histEntry);
    }
    await propertyRepo().update(id, data);
    return propertyRepo().findOne({ where: { id } });
};
// ── Delete ────────────────────────────────────────────────────────────────────
export const deletePropertyService = async (id, requesterId, requesterRole) => {
    const property = await propertyRepo().findOne({ where: { id } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    const isOwner = property.landlordId === requesterId;
    const isAdmin = requesterRole === UserRole.ADMIN;
    if (!isOwner && !isAdmin)
        throw Object.assign(new Error("Forbidden"), { statusCode: 403 });
    await propertyRepo().softDelete(id);
};
// ── Status transition ─────────────────────────────────────────────────────────
export const patchPropertyStatusService = async (id, requesterId, requesterRole, newStatus) => {
    const property = await propertyRepo().findOne({ where: { id } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    const isOwner = property.landlordId === requesterId;
    const isAdmin = requesterRole === UserRole.ADMIN;
    if (!isOwner && !isAdmin)
        throw Object.assign(new Error("Forbidden"), { statusCode: 403 });
    const transitions = isAdmin ? ADMIN_TRANSITIONS : LANDLORD_TRANSITIONS;
    const allowed = transitions[property.status] ?? [];
    if (!allowed.includes(newStatus)) {
        throw Object.assign(new Error(`Cannot transition from ${property.status} to ${newStatus}`), { statusCode: 400 });
    }
    await propertyRepo().update(id, { status: newStatus });
    return propertyRepo().findOne({ where: { id } });
};
// ── Feature ───────────────────────────────────────────────────────────────────
export const featurePropertyService = async (id) => {
    const property = await propertyRepo().findOne({ where: { id } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    await propertyRepo().update(id, { isFeatured: !property.isFeatured });
    return propertyRepo().findOne({ where: { id } });
};
// ── Price history ─────────────────────────────────────────────────────────────
export const getPriceHistoryService = async (propertyId) => {
    return priceHistoryRepo().find({
        where: { propertyId },
        order: { createdAt: "DESC" },
    });
};
export const attachPhotosService = async (propertyId, requesterId, requesterRole, photos) => {
    const property = await propertyRepo().findOne({ where: { id: propertyId } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    const isOwner = property.landlordId === requesterId;
    const isAdmin = requesterRole === UserRole.ADMIN;
    if (!isOwner && !isAdmin)
        throw Object.assign(new Error("Forbidden"), { statusCode: 403 });
    const existing = await photoRepo().count({ where: { propertyId } });
    const entities = photos.map((p, i) => photoRepo().create({ propertyId, ...p, order: p.order ?? existing + i }));
    return photoRepo().save(entities);
};
export const listPhotosService = async (propertyId) => {
    return photoRepo().find({ where: { propertyId }, order: { order: "ASC" } });
};
export const deletePhotoService = async (propertyId, photoId, requesterId, requesterRole) => {
    const property = await propertyRepo().findOne({ where: { id: propertyId } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    const isOwner = property.landlordId === requesterId;
    const isAdmin = requesterRole === UserRole.ADMIN;
    if (!isOwner && !isAdmin)
        throw Object.assign(new Error("Forbidden"), { statusCode: 403 });
    const photo = await photoRepo().findOne({ where: { id: photoId, propertyId } });
    if (!photo)
        throw Object.assign(new Error("Photo not found"), { statusCode: 404 });
    await deleteFile(photo.key).catch(() => { });
    await photoRepo().delete(photoId);
};
// ── Floor plans ───────────────────────────────────────────────────────────────
export const attachFloorPlanService = async (propertyId, requesterId, requesterRole, data) => {
    const property = await propertyRepo().findOne({ where: { id: propertyId } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    const isOwner = property.landlordId === requesterId;
    const isAdmin = requesterRole === UserRole.ADMIN;
    if (!isOwner && !isAdmin)
        throw Object.assign(new Error("Forbidden"), { statusCode: 403 });
    const plan = floorPlanRepo().create({ propertyId, ...data });
    return floorPlanRepo().save(plan);
};
export const deleteFloorPlanService = async (propertyId, planId, requesterId, requesterRole) => {
    const property = await propertyRepo().findOne({ where: { id: propertyId } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    const isOwner = property.landlordId === requesterId;
    const isAdmin = requesterRole === UserRole.ADMIN;
    if (!isOwner && !isAdmin)
        throw Object.assign(new Error("Forbidden"), { statusCode: 403 });
    const plan = await floorPlanRepo().findOne({ where: { id: planId, propertyId } });
    if (!plan)
        throw Object.assign(new Error("Floor plan not found"), { statusCode: 404 });
    await deleteFile(plan.key).catch(() => { });
    await floorPlanRepo().delete(planId);
};
export const listUnitsService = async (propertyId) => {
    const property = await propertyRepo().findOne({ where: { id: propertyId } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    return unitRepo().find({ where: { propertyId }, order: { createdAt: "ASC" } });
};
export const getUnitService = async (propertyId, unitId) => {
    const unit = await unitRepo().findOne({ where: { id: unitId, propertyId } });
    if (!unit)
        throw Object.assign(new Error("Unit not found"), { statusCode: 404 });
    return unit;
};
export const createUnitService = async (propertyId, requesterId, data) => {
    const property = await propertyRepo().findOne({ where: { id: propertyId } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    if (property.landlordId !== requesterId) {
        throw Object.assign(new Error("Forbidden"), { statusCode: 403 });
    }
    const unit = unitRepo().create({ propertyId, ...data, status: UnitStatus.AVAILABLE });
    const saved = await unitRepo().save(unit);
    // Keep totalUnits count in sync
    const count = await unitRepo().count({ where: { propertyId } });
    await propertyRepo().update(propertyId, { totalUnits: count });
    return saved;
};
export const updateUnitService = async (propertyId, unitId, requesterId, data) => {
    const property = await propertyRepo().findOne({ where: { id: propertyId } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    if (property.landlordId !== requesterId) {
        throw Object.assign(new Error("Forbidden"), { statusCode: 403 });
    }
    const unit = await unitRepo().findOne({ where: { id: unitId, propertyId } });
    if (!unit)
        throw Object.assign(new Error("Unit not found"), { statusCode: 404 });
    await unitRepo().update(unitId, data);
    return unitRepo().findOne({ where: { id: unitId } });
};
export const deleteUnitService = async (propertyId, unitId, requesterId) => {
    const property = await propertyRepo().findOne({ where: { id: propertyId } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    if (property.landlordId !== requesterId) {
        throw Object.assign(new Error("Forbidden"), { statusCode: 403 });
    }
    const unit = await unitRepo().findOne({ where: { id: unitId, propertyId } });
    if (!unit)
        throw Object.assign(new Error("Unit not found"), { statusCode: 404 });
    await unitRepo().delete(unitId);
    // Keep count in sync
    const count = await unitRepo().count({ where: { propertyId } });
    await propertyRepo().update(propertyId, { totalUnits: count });
};
//# sourceMappingURL=property.service.js.map