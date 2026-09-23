import { AppDataSource } from "../data-source.ts";
import { User, UserRole } from "../entities/User.ts";
import { Property, PropertyStatus } from "../entities/Property.ts";
import { Application } from "../entities/Application.ts";
import { Lease, LeaseStatus } from "../entities/Lease.ts";
import { Payment, PaymentStatus } from "../entities/Payment.ts";
import { Dispute, DisputeStatus } from "../entities/Dispute.ts";
import { AuditLog } from "../entities/AuditLog.ts";

const userRepo = () => AppDataSource.getRepository(User);
const propRepo = () => AppDataSource.getRepository(Property);
const appRepo = () => AppDataSource.getRepository(Application);
const leaseRepo = () => AppDataSource.getRepository(Lease);
const payRepo = () => AppDataSource.getRepository(Payment);
const disputeRepo = () => AppDataSource.getRepository(Dispute);
const auditRepo = () => AppDataSource.getRepository(AuditLog);

// ── Audit helper ──────────────────────────────────────────────────────────────

const audit = async (
  adminId: string,
  action: string,
  targetType: string,
  targetId: string,
  meta?: Record<string, unknown>,
) => {
  const log = auditRepo().create({
    adminId,
    action,
    targetType,
    targetId,
    performedAt: new Date(),
    ...(meta !== undefined && { meta }),
  } as never) as unknown as AuditLog;
  await auditRepo().save(log);
};

// ── Analytics ─────────────────────────────────────────────────────────────────

export const getAnalyticsService = async () => {
  const [
    totalUsers,
    tenants,
    landlords,
    agents,
    totalProperties,
    publishedProperties,
    pendingReviewProperties,
    totalApplications,
    totalLeases,
    activeLeases,
    totalPayments,
    successPayments,
  ] = await Promise.all([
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
    .getRawOne() as { total: string };

  return {
    users: { total: totalUsers, tenants, landlords, agents },
    properties: { total: totalProperties, published: publishedProperties, pendingReview: pendingReviewProperties },
    applications: { total: totalApplications },
    leases: { total: totalLeases, active: activeLeases },
    payments: { total: totalPayments, successful: successPayments, totalRevenue: revenueResult.total },
  };
};

// ── Property moderation ───────────────────────────────────────────────────────

export const listAdminPropertiesService = async (page: number, limit: number) => {
  const [data, total] = await propRepo().findAndCount({
    relations: { landlord: true },
    order: { createdAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
    withDeleted: true,
  });
  return { data, total };
};

export const moderatePropertyService = async (
  adminId: string,
  propertyId: string,
  status: PropertyStatus,
  note?: string,
) => {
  const property = await propRepo().findOne({ where: { id: propertyId } });
  if (!property) throw Object.assign(new Error("Property not found"), { statusCode: 404 });

  await propRepo().update(propertyId, { status } as never);
  await audit(adminId, "moderate_property", "Property", propertyId, {
    previousStatus: property.status,
    newStatus: status,
    ...(note !== undefined && { note }),
  });

  return propRepo().findOne({ where: { id: propertyId } });
};

// ── Disputes ──────────────────────────────────────────────────────────────────

export const listDisputesService = async (page: number, limit: number) => {
  const [data, total] = await disputeRepo().findAndCount({
    relations: { raisedBy: true, property: true },
    order: { createdAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
  });
  return { data, total };
};

export const createDisputeService = async (
  adminId: string,
  params: {
    raisedById: string;
    propertyId: string;
    leaseId?: string | undefined;
    description: string;
  },
) => {
  const dispute = disputeRepo().create({
    raisedById: params.raisedById,
    propertyId: params.propertyId,
    description: params.description,
    status: DisputeStatus.OPEN,
    ...(params.leaseId !== undefined && { leaseId: params.leaseId }),
  } as never) as unknown as Dispute;
  await disputeRepo().save(dispute);
  await audit(adminId, "create_dispute", "Dispute", dispute.id);
  return dispute;
};

export const getDisputeService = async (id: string) => {
  const dispute = await disputeRepo().findOne({
    where: { id },
    relations: { raisedBy: true, property: true, lease: true },
  });
  if (!dispute) throw Object.assign(new Error("Dispute not found"), { statusCode: 404 });
  return dispute;
};

export const patchDisputeStatusService = async (
  adminId: string,
  id: string,
  status: DisputeStatus,
) => {
  const dispute = await disputeRepo().findOne({ where: { id } });
  if (!dispute) throw Object.assign(new Error("Dispute not found"), { statusCode: 404 });

  await disputeRepo().update(id, { status } as never);
  await audit(adminId, "update_dispute_status", "Dispute", id, {
    previousStatus: dispute.status,
    newStatus: status,
  });

  return disputeRepo().findOne({ where: { id } });
};

// ── Refunds ───────────────────────────────────────────────────────────────────

export const refundPaymentService = async (adminId: string, paymentId: string) => {
  const payment = await payRepo().findOne({ where: { id: paymentId } });
  if (!payment) throw Object.assign(new Error("Payment not found"), { statusCode: 404 });
  if (payment.status !== PaymentStatus.SUCCESS)
    throw Object.assign(new Error("Only successful payments can be refunded"), { statusCode: 400 });

  await payRepo().update(paymentId, { status: PaymentStatus.REFUNDED } as never);
  await audit(adminId, "refund_payment", "Payment", paymentId, { amount: payment.amount });

  return payRepo().findOne({ where: { id: paymentId } });
};

// ── Audit log ─────────────────────────────────────────────────────────────────

export const listAuditLogsService = async (page: number, limit: number) => {
  const [data, total] = await auditRepo().findAndCount({
    relations: { admin: true },
    order: { performedAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
  });
  return { data, total };
};
