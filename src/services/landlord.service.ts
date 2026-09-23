import { AppDataSource } from "../data-source.ts";
import { Property, PropertyStatus } from "../entities/Property.ts";
import { Lease, LeaseStatus } from "../entities/Lease.ts";
import { Payment, PaymentStatus, PaymentType } from "../entities/Payment.ts";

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

  return {
    totalListings,
    publishedListings,
    activeLeases,
    activeTenants: Number(rentedUnits.count),
    totalRentCollected: rentResult.total,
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
