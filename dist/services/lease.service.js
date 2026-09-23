import { AppDataSource } from "../data-source.js";
import { Lease, LeaseStatus } from "../entities/Lease.js";
import { RenewalRequest, RenewalStatus } from "../entities/RenewalRequest.js";
import { Property } from "../entities/Property.js";
import { UserRole } from "../entities/User.js";
const leaseRepo = () => AppDataSource.getRepository(Lease);
const renewalRepo = () => AppDataSource.getRepository(RenewalRequest);
const propertyRepo = () => AppDataSource.getRepository(Property);
const ALLOWED_STATUS_TRANSITIONS = {
    [LeaseStatus.PENDING_SIGNATURE]: [LeaseStatus.ACTIVE, LeaseStatus.TERMINATED],
    [LeaseStatus.ACTIVE]: [LeaseStatus.EXPIRED, LeaseStatus.TERMINATED, LeaseStatus.RENEWED],
    [LeaseStatus.RENEWED]: [LeaseStatus.EXPIRED, LeaseStatus.TERMINATED],
};
// ── List ──────────────────────────────────────────────────────────────────────
export const listLeasesService = async (userId, role, page, limit) => {
    const qb = leaseRepo()
        .createQueryBuilder("l")
        .leftJoinAndSelect("l.property", "property")
        .leftJoinAndSelect("l.unit", "unit");
    if (role === UserRole.TENANT) {
        qb.where("l.tenantId = :userId", { userId });
    }
    else if (role === UserRole.LANDLORD) {
        qb.where("l.landlordId = :userId", { userId });
    }
    // ADMIN sees all
    const [data, total] = await qb
        .orderBy("l.createdAt", "DESC")
        .skip((page - 1) * limit)
        .take(limit)
        .getManyAndCount();
    return { data, total };
};
// ── Get single ────────────────────────────────────────────────────────────────
export const getLeaseService = async (id, userId, role) => {
    const lease = await leaseRepo().findOne({
        where: { id },
        relations: { property: true, unit: true },
    });
    if (!lease)
        throw Object.assign(new Error("Lease not found"), { statusCode: 404 });
    const isTenant = role === UserRole.TENANT && lease.tenantId === userId;
    const isLandlord = role === UserRole.LANDLORD && lease.landlordId === userId;
    const isAdmin = role === UserRole.ADMIN;
    if (!isTenant && !isLandlord && !isAdmin) {
        throw Object.assign(new Error("Lease not found"), { statusCode: 404 });
    }
    return lease;
};
// ── Patch status ──────────────────────────────────────────────────────────────
export const patchLeaseStatusService = async (id, requesterId, role, newStatus) => {
    const lease = await leaseRepo().findOne({ where: { id } });
    if (!lease)
        throw Object.assign(new Error("Lease not found"), { statusCode: 404 });
    const isAdmin = role === UserRole.ADMIN;
    if (!isAdmin && lease.landlordId !== requesterId) {
        throw Object.assign(new Error("Forbidden"), { statusCode: 403 });
    }
    const allowed = ALLOWED_STATUS_TRANSITIONS[lease.status] ?? [];
    if (!allowed.includes(newStatus)) {
        throw Object.assign(new Error(`Cannot transition from ${lease.status} to ${newStatus}`), { statusCode: 400 });
    }
    await leaseRepo().update(id, { status: newStatus });
    return leaseRepo().findOne({ where: { id } });
};
// ── Renewal requests ──────────────────────────────────────────────────────────
export const createRenewalRequestService = async (leaseId, tenantId, durationMonths) => {
    const lease = await leaseRepo().findOne({ where: { id: leaseId, tenantId } });
    if (!lease)
        throw Object.assign(new Error("Lease not found"), { statusCode: 404 });
    if (lease.status !== LeaseStatus.ACTIVE) {
        throw Object.assign(new Error("Renewal can only be requested on an active lease"), { statusCode: 400 });
    }
    // Only one pending renewal at a time
    const pending = await renewalRepo().findOne({
        where: { leaseId, status: RenewalStatus.PENDING },
    });
    if (pending) {
        throw Object.assign(new Error("A renewal request is already pending"), { statusCode: 409 });
    }
    const req = renewalRepo().create({ leaseId, tenantId, durationMonths });
    return renewalRepo().save(req);
};
export const listRenewalRequestsService = async (leaseId, requesterId, role) => {
    const lease = await leaseRepo().findOne({ where: { id: leaseId } });
    if (!lease)
        throw Object.assign(new Error("Lease not found"), { statusCode: 404 });
    const isAdmin = role === UserRole.ADMIN;
    if (!isAdmin && lease.landlordId !== requesterId) {
        throw Object.assign(new Error("Forbidden"), { statusCode: 403 });
    }
    return renewalRepo().find({ where: { leaseId }, order: { createdAt: "DESC" } });
};
export const patchRenewalRequestService = async (leaseId, reqId, requesterId, role, newStatus) => {
    const lease = await leaseRepo().findOne({ where: { id: leaseId } });
    if (!lease)
        throw Object.assign(new Error("Lease not found"), { statusCode: 404 });
    const isAdmin = role === UserRole.ADMIN;
    if (!isAdmin && lease.landlordId !== requesterId) {
        throw Object.assign(new Error("Forbidden"), { statusCode: 403 });
    }
    const renewal = await renewalRepo().findOne({ where: { id: reqId, leaseId } });
    if (!renewal)
        throw Object.assign(new Error("Renewal request not found"), { statusCode: 404 });
    if (renewal.status !== RenewalStatus.PENDING) {
        throw Object.assign(new Error("Renewal request already resolved"), { statusCode: 400 });
    }
    await renewalRepo().update(reqId, { status: newStatus });
    // On approval: extend lease end date and mark as renewed
    if (newStatus === RenewalStatus.APPROVED) {
        const newEnd = new Date(lease.endDate);
        newEnd.setMonth(newEnd.getMonth() + renewal.durationMonths);
        await leaseRepo().update(leaseId, {
            status: LeaseStatus.RENEWED,
            endDate: newEnd,
        });
    }
    return renewalRepo().findOne({ where: { id: reqId } });
};
// ── Property-level application list (landlord dashboard) ──────────────────────
export const getPropertyApplicationsService = async (propertyId, requesterId, role, page, limit) => {
    const property = await propertyRepo().findOne({ where: { id: propertyId } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    const isAdmin = role === UserRole.ADMIN;
    if (!isAdmin && property.landlordId !== requesterId) {
        throw Object.assign(new Error("Forbidden"), { statusCode: 403 });
    }
    const { Application } = await import("../entities/Application.js");
    const appRepo = AppDataSource.getRepository(Application);
    const [data, total] = await appRepo.findAndCount({
        where: { propertyId },
        skip: (page - 1) * limit,
        take: limit,
        order: { createdAt: "DESC" },
        relations: { unit: true },
    });
    return { data, total };
};
//# sourceMappingURL=lease.service.js.map