import { AppDataSource } from "../data-source.js";
import { User, UserRole } from "../entities/User.js";
import { Property, PropertyStatus } from "../entities/Property.js";
import { Application } from "../entities/Application.js";
import { Lease, LeaseStatus } from "../entities/Lease.js";
import { Payment, PaymentStatus } from "../entities/Payment.js";
import { Dispute, DisputeStatus } from "../entities/Dispute.js";
import { AuditLog } from "../entities/AuditLog.js";
const userRepo = () => AppDataSource.getRepository(User);
const propRepo = () => AppDataSource.getRepository(Property);
const appRepo = () => AppDataSource.getRepository(Application);
const leaseRepo = () => AppDataSource.getRepository(Lease);
const payRepo = () => AppDataSource.getRepository(Payment);
const disputeRepo = () => AppDataSource.getRepository(Dispute);
const auditRepo = () => AppDataSource.getRepository(AuditLog);
// ── Audit helper ──────────────────────────────────────────────────────────────
const audit = async (adminId, action, targetType, targetId, meta) => {
    const log = auditRepo().create({
        adminId,
        action,
        targetType,
        targetId,
        performedAt: new Date(),
        ...(meta !== undefined && { meta }),
    });
    await auditRepo().save(log);
};
// ── Analytics ─────────────────────────────────────────────────────────────────
export const getAnalyticsService = async () => {
    const [totalUsers, tenants, landlords, agents, totalProperties, publishedProperties, pendingReviewProperties, totalApplications, totalLeases, activeLeases, totalPayments, successPayments,] = await Promise.all([
        userRepo().count(),
        userRepo().count({ where: { role: UserRole.TENANT } }),
        userRepo().count({ where: { role: UserRole.LANDLORD } }),
        userRepo().count({ where: { role: UserRole.AGENT } }),
        propRepo().count(),
        propRepo().count({ where: { status: PropertyStatus.PUBLISHED } }),
        propRepo().count({ where: { status: PropertyStatus.PENDING_REVIEW } }),
        appRepo().count(),
        leaseRepo().count(),
        leaseRepo().count({ where: { status: LeaseStatus.ACTIVE } }),
        payRepo().count(),
        payRepo().count({ where: { status: PaymentStatus.SUCCESS } }),
    ]);
    const revenueResult = await payRepo()
        .createQueryBuilder("p")
        .where("p.status = :status", { status: PaymentStatus.SUCCESS })
        .select("COALESCE(SUM(p.amount), 0)", "total")
        .getRawOne();
    return {
        users: { total: totalUsers, tenants, landlords, agents },
        properties: { total: totalProperties, published: publishedProperties, pendingReview: pendingReviewProperties },
        applications: { total: totalApplications },
        leases: { total: totalLeases, active: activeLeases },
        payments: { total: totalPayments, successful: successPayments, totalRevenue: revenueResult.total },
    };
};
// ── Property moderation ───────────────────────────────────────────────────────
export const listAdminPropertiesService = async (page, limit) => {
    const [data, total] = await propRepo().findAndCount({
        relations: { landlord: true },
        order: { createdAt: "DESC" },
        skip: (page - 1) * limit,
        take: limit,
        withDeleted: true,
    });
    return { data, total };
};
export const moderatePropertyService = async (adminId, propertyId, status, note) => {
    const property = await propRepo().findOne({ where: { id: propertyId } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    await propRepo().update(propertyId, { status });
    await audit(adminId, "moderate_property", "Property", propertyId, {
        previousStatus: property.status,
        newStatus: status,
        ...(note !== undefined && { note }),
    });
    return propRepo().findOne({ where: { id: propertyId } });
};
// ── Disputes ──────────────────────────────────────────────────────────────────
export const listDisputesService = async (page, limit) => {
    const [data, total] = await disputeRepo().findAndCount({
        relations: { raisedBy: true, property: true },
        order: { createdAt: "DESC" },
        skip: (page - 1) * limit,
        take: limit,
    });
    return { data, total };
};
export const createDisputeService = async (adminId, params) => {
    const dispute = disputeRepo().create({
        raisedById: params.raisedById,
        propertyId: params.propertyId,
        description: params.description,
        status: DisputeStatus.OPEN,
        ...(params.leaseId !== undefined && { leaseId: params.leaseId }),
    });
    await disputeRepo().save(dispute);
    await audit(adminId, "create_dispute", "Dispute", dispute.id);
    return dispute;
};
export const getDisputeService = async (id) => {
    const dispute = await disputeRepo().findOne({
        where: { id },
        relations: { raisedBy: true, property: true, lease: true },
    });
    if (!dispute)
        throw Object.assign(new Error("Dispute not found"), { statusCode: 404 });
    return dispute;
};
export const patchDisputeStatusService = async (adminId, id, status) => {
    const dispute = await disputeRepo().findOne({ where: { id } });
    if (!dispute)
        throw Object.assign(new Error("Dispute not found"), { statusCode: 404 });
    await disputeRepo().update(id, { status });
    await audit(adminId, "update_dispute_status", "Dispute", id, {
        previousStatus: dispute.status,
        newStatus: status,
    });
    return disputeRepo().findOne({ where: { id } });
};
// ── Refunds ───────────────────────────────────────────────────────────────────
export const refundPaymentService = async (adminId, paymentId) => {
    const payment = await payRepo().findOne({ where: { id: paymentId } });
    if (!payment)
        throw Object.assign(new Error("Payment not found"), { statusCode: 404 });
    if (payment.status !== PaymentStatus.SUCCESS)
        throw Object.assign(new Error("Only successful payments can be refunded"), { statusCode: 400 });
    await payRepo().update(paymentId, { status: PaymentStatus.REFUNDED });
    await audit(adminId, "refund_payment", "Payment", paymentId, { amount: payment.amount });
    return payRepo().findOne({ where: { id: paymentId } });
};
// ── Audit log ─────────────────────────────────────────────────────────────────
export const listAuditLogsService = async (page, limit) => {
    const [data, total] = await auditRepo().findAndCount({
        relations: { admin: true },
        order: { performedAt: "DESC" },
        skip: (page - 1) * limit,
        take: limit,
    });
    return { data, total };
};
//# sourceMappingURL=admin.service.js.map