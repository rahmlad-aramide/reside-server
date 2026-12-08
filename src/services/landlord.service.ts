import { AppDataSource } from "../data-source.ts";
import { Property, PropertyStatus } from "../entities/Property.ts";
import { Lease, LeaseStatus } from "../entities/Lease.ts";
import { Payment, PaymentStatus, PaymentType } from "../entities/Payment.ts";
import { PropertyUnit, UnitStatus } from "../entities/PropertyUnit.ts";
import { Application, ApplicationStatus } from "../entities/Application.ts";
import { In } from "typeorm";

const propRepo = () => AppDataSource.getRepository(Property);
const leaseRepo = () => AppDataSource.getRepository(Lease);
const payRepo = () => AppDataSource.getRepository(Payment);

export const getLandlordDashboardService = async (landlordId: string) => {
  const [totalListings, publishedListings, activeLeases, rentedUnits] = await Promise.all([
    propRepo().count({ where: { landlordId } }),
    propRepo().count({ where: { landlordId, status: PropertyStatus.PUBLISHED } }),
    leaseRepo().count({ where: { landlordId, status: LeaseStatus.ACTIVE } }),
    leaseRepo()
      .createQueryBuilder("l")
      .where("l.landlordId = :landlordId", { landlordId })
      .andWhere("l.status = :status", { status: LeaseStatus.ACTIVE })
      .select("COUNT(DISTINCT l.tenantId)", "count")
      .getRawOne() as Promise<{ count: string }>,
  ]);

  // Total rent collected (success payments on landlord's leases)
  const rentResult = await payRepo()
    .createQueryBuilder("p")
    .innerJoin(Lease, "l", "l.id = p.leaseId AND l.landlordId = :landlordId", { landlordId })
    .where("p.status = :status", { status: PaymentStatus.SUCCESS })
    .andWhere("p.type = :type", { type: PaymentType.RENT })
    .select("COALESCE(SUM(p.amount), 0)", "total")
    .getRawOne() as { total: string };

  // ── Rent roll for the current month ──
  // A tenant is "paid" when they have a successful rent payment this calendar month,
  // otherwise "overdue" once their monthly due day (lease start day, capped at 28) has passed.
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const leases = await leaseRepo().find({ where: { landlordId, status: LeaseStatus.ACTIVE } });
  const rentThisMonth = leases.length
    ? await payRepo()
        .createQueryBuilder("p")
        .where("p.leaseId IN (:...ids)", { ids: leases.map((l) => l.id) })
        .andWhere("p.status = :s AND p.type = :t", { s: PaymentStatus.SUCCESS, t: PaymentType.RENT })
        .andWhere("p.paidAt >= :monthStart", { monthStart })
        .getMany()
    : [];
  const paidIds = new Set(rentThisMonth.map((p) => p.leaseId));
  const collectedThisMonth = rentThisMonth.reduce((t, p) => t + Number(p.amount), 0);
  const unpaid = leases.filter((l) => !paidIds.has(l.id));
  const overdue = unpaid.filter((l) => Math.min(new Date(l.startDate).getDate(), 28) < now.getDate());
  const outstandingRent = unpaid.reduce((t, l) => t + Number(l.monthlyRent), 0);

  const props = await propRepo().find({ where: { landlordId }, select: { id: true } });
  const propIds = props.map((p) => p.id);
  const [totalUnits, occupiedUnits, pendingApplications, yearPaid] = propIds.length
    ? await Promise.all([
        AppDataSource.getRepository(PropertyUnit).count({ where: { propertyId: In(propIds) } }),
        AppDataSource.getRepository(PropertyUnit).count({ where: { propertyId: In(propIds), status: UnitStatus.OCCUPIED } }),
        AppDataSource.getRepository(Application).count({
          where: { propertyId: In(propIds), status: In([ApplicationStatus.SUBMITTED, ApplicationStatus.UNDER_REVIEW]) },
        }),
        payRepo()
          .createQueryBuilder("p")
          .innerJoin(Lease, "l", "l.id = p.leaseId AND l.landlordId = :landlordId", { landlordId })
          .where("p.status = :s AND p.type = :t", { s: PaymentStatus.SUCCESS, t: PaymentType.RENT })
          .andWhere("p.paidAt >= :yearStart", { yearStart: new Date(now.getFullYear(), 0, 1) })
          .select("COALESCE(SUM(p.amount), 0)", "total")
          .getRawOne() as Promise<{ total: string }>,
      ])
    : [0, 0, 0, { total: "0" }];
  const in90 = new Date(now.getTime() + 90 * 864e5);
  const expiringSoon = leases.filter((l) => new Date(l.endDate) <= in90).length;

  return {
    totalListings,
    publishedListings,
    activeLeases,
    activeTenants: Number(rentedUnits.count),
    totalRentCollected: rentResult.total,
    collectedThisMonth,
    outstandingRent,
    overdueTenants: overdue.length,
    paidTenants: leases.length - unpaid.length,
    totalUnits,
    occupiedUnits,
    occupancyRate: totalUnits ? Math.round((occupiedUnits / totalUnits) * 100) : 0,
    pendingApplications,
    expiringSoon,
    yearCollected: Number((yearPaid as { total: string }).total),
    expectedMonthlyRent: leases.reduce((t, l) => t + Number(l.monthlyRent), 0),
  };
};

export const getLandlordTenantsService = async (
  landlordId: string,
  page: number,
  limit: number,
) => {
  const qb = leaseRepo()
    .createQueryBuilder("l")
    .where("l.landlordId = :landlordId", { landlordId })
    .andWhere("l.status = :status", { status: LeaseStatus.ACTIVE })
    .leftJoinAndSelect("l.tenant", "tenant")
    .leftJoinAndSelect("l.property", "property")
    .leftJoinAndSelect("l.unit", "unit")
    .orderBy("l.createdAt", "DESC")
    .skip((page - 1) * limit)
    .take(limit);

  const [data, total] = await qb.getManyAndCount();

  // Annotate each lease with this month's rent state (paid / due / overdue), same rule as the dashboard.
  const now = new Date();
  const paid = data.length
    ? await payRepo()
        .createQueryBuilder("p")
        .where("p.leaseId IN (:...ids)", { ids: data.map((l) => l.id) })
        .andWhere("p.status = :s AND p.type = :t", { s: PaymentStatus.SUCCESS, t: PaymentType.RENT })
        .andWhere("p.paidAt >= :monthStart", { monthStart: new Date(now.getFullYear(), now.getMonth(), 1) })
        .getMany()
    : [];
  const paidIds = new Set(paid.map((p) => p.leaseId));
  for (const l of data) {
    const dueDay = Math.min(new Date(l.startDate).getDate(), 28);
    Object.assign(l, { rentStatus: paidIds.has(l.id) ? "paid" : dueDay < now.getDate() ? "overdue" : "due", dueDay });
  }
  return { data, total };
};

export const getTenantPaymentsForLandlordService = async (
  landlordId: string,
  tenantId: string,
  page: number,
  limit: number,
) => {
  // Verify the tenant has at least one lease with this landlord
  const lease = await leaseRepo().findOne({ where: { landlordId, tenantId } });
  if (!lease) throw Object.assign(new Error("Tenant not found on your properties"), { statusCode: 404 });

  const [data, total] = await payRepo()
    .createQueryBuilder("p")
    .innerJoin(Lease, "l", "l.id = p.leaseId AND l.landlordId = :landlordId", { landlordId })
    .where("p.tenantId = :tenantId", { tenantId })
    .orderBy("p.createdAt", "DESC")
    .skip((page - 1) * limit)
    .take(limit)
    .getManyAndCount();

  return { data, total };
};

export const getLandlordPayoutsService = async (
  landlordId: string,
  page: number,
  limit: number,
) => {
  // Payouts = successful wallet_withdrawal payments by the landlord's tenants
  // In practice this will be direct Paystack transfers — for now we surface
  // the RENT payments received as "payout-eligible" records
  const [data, total] = await payRepo()
    .createQueryBuilder("p")
    .innerJoin(Lease, "l", "l.id = p.leaseId AND l.landlordId = :landlordId", { landlordId })
    .leftJoinAndSelect("p.tenant", "tenant")
    .leftJoinAndSelect("p.lease", "lease")
    .leftJoinAndSelect("lease.unit", "unit")
    .leftJoinAndSelect("lease.property", "property")
    .where("p.status = :status", { status: PaymentStatus.SUCCESS })
    .andWhere("p.type IN (:...types)", {
      types: [PaymentType.RENT, PaymentType.AGREEMENT_FEE, PaymentType.CAUTION_FEE],
    })
    .orderBy("p.paidAt", "DESC")
    .skip((page - 1) * limit)
    .take(limit)
    .getManyAndCount();

  return { data, total };
};
