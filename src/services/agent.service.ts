import { AppDataSource } from "../data-source.ts";
import { AgentAssignment } from "../entities/AgentAssignment.ts";
import { Commission, CommissionStatus } from "../entities/Commission.ts";
import { Application, ApplicationStatus } from "../entities/Application.ts";
import { Lease } from "../entities/Lease.ts";
import { Payment, PaymentStatus, PaymentType } from "../entities/Payment.ts";
import { EmploymentProfile } from "../entities/EmploymentProfile.ts";
import { In, IsNull } from "typeorm";

const assignRepo = () => AppDataSource.getRepository(AgentAssignment);
const commRepo = () => AppDataSource.getRepository(Commission);
const appRepo = () => AppDataSource.getRepository(Application);

export const getAgentDashboardService = async (agentId: string) => {
  const [totalAssigned, openApplications, pendingCommissions, paidCommissions] = await Promise.all([
    assignRepo().count({ where: { agentId } }),
    appRepo().count({
      where: [
        { agentId, status: ApplicationStatus.SUBMITTED },
        { agentId, status: ApplicationStatus.UNDER_REVIEW },
      ],
    }),
    commRepo().count({ where: { agentId, status: CommissionStatus.PENDING } }),
    commRepo().count({ where: { agentId, status: CommissionStatus.PAID } }),
  ]);

  const [pendingTotal, paidTotal] = await Promise.all([
    commRepo()
      .createQueryBuilder("c")
      .where("c.agentId = :agentId", { agentId })
      .andWhere("c.status = :status", { status: CommissionStatus.PENDING })
      .select("COALESCE(SUM(c.amount), 0)", "total")
      .getRawOne() as Promise<{ total: string }>,
    commRepo()
      .createQueryBuilder("c")
      .where("c.agentId = :agentId", { agentId })
      .andWhere("c.status = :status", { status: CommissionStatus.PAID })
      .select("COALESCE(SUM(c.amount), 0)", "total")
      .getRawOne() as Promise<{ total: string }>,
  ]);

  // Listings/landlords/cities this agent is working with, plus a 6 month commission trend.
  const mine = await appRepo().find({ where: { agentId }, relations: { property: true } });
  const props = new Map(mine.map((a) => [a.propertyId, a.property]));
  const now = new Date();
  const comms = await commRepo().find({ where: { agentId } });
  const trend = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
    const total = comms
      .filter((c) => { const t = new Date(c.createdAt); return t.getFullYear() === d.getFullYear() && t.getMonth() === d.getMonth(); })
      .reduce((sum, c) => sum + Number(c.amount), 0);
    return { month: d.toLocaleString("en", { month: "short" }), year: d.getFullYear(), total };
  });
  const newApplications = await appRepo().count({
    where: [
      { agentId: IsNull(), status: ApplicationStatus.SUBMITTED },
      { agentId: IsNull(), status: ApplicationStatus.UNDER_REVIEW },
    ],
  });

  return {
    totalAssigned,
    openApplications,
    newApplications,
    activeListings: props.size,
    landlords: new Set([...props.values()].map((p) => p.landlordId)).size,
    cities: new Set([...props.values()].map((p) => p.state)).size,
    commissionThisMonth: trend[5]!.total,
    commissionLastMonth: trend[4]!.total,
    trend,
    commissions: {
      pending: pendingCommissions,
      paid: paidCommissions,
      pendingAmount: pendingTotal.total,
      paidAmount: paidTotal.total,
    },
  };
};

/** Applications nobody has claimed yet, with applicant details, so an agent can take them on. */
export const listOpenApplicationsService = async (page: number, limit: number) => {
  const [data, total] = await appRepo().findAndCount({
    where: [
      { agentId: IsNull(), status: ApplicationStatus.SUBMITTED },
      { agentId: IsNull(), status: ApplicationStatus.UNDER_REVIEW },
    ],
    relations: { property: true, unit: true, tenant: true },
    order: { createdAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
  });
  const employment = data.length ? await AppDataSource.getRepository(EmploymentProfile).find({ where: { userId: In(data.map((a) => a.tenantId)) } }) : [];
  for (const a of data) Object.assign(a, { employment: employment.find((e) => e.userId === a.tenantId) ?? null });
  return { data, total };
};

/** Landlords and tenants on the agent's applications (derived from leases the agent brought in). */
export const listAgentClientsService = async (agentId: string) => {
  const apps = await appRepo().find({ where: { agentId }, select: { id: true } });
  const leases = apps.length
    ? await AppDataSource.getRepository(Lease).find({
        where: { applicationId: In(apps.map((a) => a.id)) },
        relations: { landlord: true, tenant: true, property: true, unit: true },
        order: { createdAt: "DESC" },
      })
    : [];
  const now = new Date();
  const paid = leases.length
    ? await AppDataSource.getRepository(Payment)
        .createQueryBuilder("p")
        .where("p.leaseId IN (:...ids)", { ids: leases.map((l) => l.id) })
        .andWhere("p.status = :s AND p.type = :t", { s: PaymentStatus.SUCCESS, t: PaymentType.RENT })
        .andWhere("p.paidAt >= :m", { m: new Date(now.getFullYear(), now.getMonth(), 1) })
        .getMany()
    : [];
  const paidIds = new Set(paid.map((p) => p.leaseId));
  const comms = await commRepo().find({ where: { agentId } });
  const tenants = leases.map((l) => {
    const dueDay = Math.min(new Date(l.startDate).getDate(), 28);
    return Object.assign(l, { rentStatus: paidIds.has(l.id) ? "paid" : dueDay < now.getDate() ? "overdue" : "due", dueDay });
  });
  const byLandlord = new Map<string, { landlord: unknown; properties: Map<string, unknown>; totalRent: number; commission: number }>();
  for (const l of leases) {
    const row = byLandlord.get(l.landlordId) ?? { landlord: l.landlord, properties: new Map(), totalRent: 0, commission: 0 };
    row.properties.set(l.propertyId, l.property);
    row.totalRent += Number(l.monthlyRent) * 12;
    row.commission += comms.filter((c) => c.leaseId === l.id).reduce((t, c) => t + Number(c.amount), 0);
    byLandlord.set(l.landlordId, row);
  }
  const landlords = [...byLandlord.values()].map((r) => ({ landlord: r.landlord, properties: [...r.properties.values()], totalRent: r.totalRent, commission: r.commission }));
  return { landlords, tenants };
};

export const listAgentAssignmentsService = async (
  agentId: string,
  page: number,
  limit: number,
) => {
  const [data, total] = await assignRepo().findAndCount({
    where: { agentId },
    relations: { application: true },
    order: { assignedAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
  });
  return { data, total };
};

export const assignSelfToApplicationService = async (agentId: string, applicationId: string) => {
  const application = await appRepo().findOne({ where: { id: applicationId } });
  if (!application) throw Object.assign(new Error("Application not found"), { statusCode: 404 });
  if (
    application.status !== ApplicationStatus.SUBMITTED &&
    application.status !== ApplicationStatus.UNDER_REVIEW
  ) {
    throw Object.assign(new Error("Cannot assign to a closed application"), { statusCode: 400 });
  }

  const existing = await assignRepo().findOne({ where: { agentId, applicationId } });
  if (existing) throw Object.assign(new Error("Already assigned to this application"), { statusCode: 409 });

  const assignment = assignRepo().create({
    agentId,
    applicationId,
    assignedAt: new Date(),
  } as never) as unknown as AgentAssignment;

  await assignRepo().save(assignment);

  // Also set agentId on the application itself
  await appRepo().update(applicationId, { agentId } as never);

  return assignment;
};

export const listAgentCommissionsService = async (
  agentId: string,
  page: number,
  limit: number,
) => {
  const [data, total] = await commRepo().findAndCount({
    where: { agentId },
    relations: { lease: { property: true, unit: true, landlord: true, tenant: true } },
    order: { createdAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
  });
  return { data, total };
};

export const getAgentCommissionSummaryService = async (agentId: string) => {
  const result = await commRepo()
    .createQueryBuilder("c")
    .where("c.agentId = :agentId", { agentId })
    .select("c.status", "status")
    .addSelect("COUNT(*)", "count")
    .addSelect("COALESCE(SUM(c.amount), 0)", "total")
    .groupBy("c.status")
    .getRawMany() as { status: string; count: string; total: string }[];

  const summary = { pending: { count: 0, total: "0" }, paid: { count: 0, total: "0" } };
  for (const row of result) {
    if (row.status === CommissionStatus.PENDING) {
      summary.pending = { count: Number(row.count), total: row.total };
    } else if (row.status === CommissionStatus.PAID) {
      summary.paid = { count: Number(row.count), total: row.total };
    }
  }
  return summary;
};
