import { In } from "typeorm";
import { AppDataSource } from "../data-source.ts";
import { EmploymentProfile } from "../entities/EmploymentProfile.ts";
import { Application, ApplicationStatus } from "../entities/Application.ts";
import { ApplicationDocument, ApplicationDocumentType } from "../entities/ApplicationDocument.ts";
import { Lease, LeaseStatus } from "../entities/Lease.ts";
import { LeaseSignature } from "../entities/LeaseSignature.ts";
import { Property, PropertyStatus } from "../entities/Property.ts";
import { PropertyUnit, UnitStatus } from "../entities/PropertyUnit.ts";
import { UserRole } from "../entities/User.ts";

const appRepo = () => AppDataSource.getRepository(Application);
const docRepo = () => AppDataSource.getRepository(ApplicationDocument);
const leaseRepo = () => AppDataSource.getRepository(Lease);
const sigRepo = () => AppDataSource.getRepository(LeaseSignature);
const propertyRepo = () => AppDataSource.getRepository(Property);
const unitRepo = () => AppDataSource.getRepository(PropertyUnit);

// ── Allowed status transitions (landlord / admin) ─────────────────────────────
const ALLOWED_TRANSITIONS: Partial<Record<ApplicationStatus, ApplicationStatus[]>> = {
  [ApplicationStatus.SUBMITTED]: [
    ApplicationStatus.UNDER_REVIEW,
    ApplicationStatus.APPROVED,
    ApplicationStatus.REJECTED,
  ],
  [ApplicationStatus.UNDER_REVIEW]: [
    ApplicationStatus.APPROVED,
    ApplicationStatus.REJECTED,
  ],
};

// ── Create ────────────────────────────────────────────────────────────────────
export interface CreateApplicationData {
  propertyId: string;
  unitId?: string | undefined;
  moveInDate: Date;
  leaseDurationMonths: number;
  reason?: string | undefined;
}

export const createApplicationService = async (
  tenantId: string,
  data: CreateApplicationData,
) => {
  const property = await propertyRepo().findOne({ where: { id: data.propertyId } });
  if (!property) throw Object.assign(new Error("Property not found"), { statusCode: 404 });
  if (property.status !== PropertyStatus.PUBLISHED) {
    throw Object.assign(new Error("Property is not available for applications"), { statusCode: 400 });
  }

  // Validate unit if provided
  if (data.unitId) {
    const unit = await unitRepo().findOne({ where: { id: data.unitId, propertyId: data.propertyId } });
    if (!unit) throw Object.assign(new Error("Unit not found on this property"), { statusCode: 404 });
    if (unit.status !== UnitStatus.AVAILABLE) {
      throw Object.assign(new Error("Unit is not available"), { statusCode: 400 });
    }
  }

  // Prevent duplicate active application
  const existing = await appRepo().findOne({
    where: [
      { tenantId, propertyId: data.propertyId, unitId: data.unitId ?? undefined as never },
    ],
  });
  if (
    existing &&
    existing.status !== ApplicationStatus.WITHDRAWN &&
    existing.status !== ApplicationStatus.REJECTED
  ) {
    throw Object.assign(
      new Error("You already have an active application for this property"),
      { statusCode: 409 },
    );
  }

  const application = appRepo().create({
    tenantId,
    propertyId: data.propertyId,
    moveInDate: data.moveInDate,
    leaseDurationMonths: data.leaseDurationMonths,
    status: ApplicationStatus.DRAFT,
    step: 1,
    ...(data.unitId && { unitId: data.unitId }),
    ...(data.reason && { reason: data.reason }),
  } as never);

  return appRepo().save(application);
};

// ── List (role-aware) ─────────────────────────────────────────────────────────
export const listApplicationsService = async (
  userId: string,
  role: UserRole,
  page: number,
  limit: number,
) => {
  const qb = appRepo()
    .createQueryBuilder("a")
    .leftJoinAndSelect("a.property", "property")
    .leftJoinAndSelect("a.unit", "unit")
    .leftJoinAndSelect("a.tenant", "tenant");

  if (role === UserRole.TENANT) {
    qb.where("a.tenantId = :userId", { userId });
  } else if (role === UserRole.LANDLORD) {
    qb.innerJoin(Property, "p", "p.id = a.propertyId AND p.landlordId = :userId", { userId });
  } else if (role === UserRole.AGENT) {
    qb.where("a.agentId = :userId", { userId });
  }
  // ADMIN sees all

  const [data, total] = await qb
    .orderBy("a.createdAt", "DESC")
    .skip((page - 1) * limit)
    .take(limit)
    .getManyAndCount();

  if (role !== UserRole.TENANT) await attachApplicantDetails(data);
  return { data, total };
};

/** Landlord/agent/admin review: attach each applicant's employment profile and uploaded documents. */
const attachApplicantDetails = async (apps: Application[]) => {
  if (!apps.length) return;
  const employment = await AppDataSource.getRepository(EmploymentProfile).find({ where: { userId: In(apps.map((a) => a.tenantId)) } });
  const docs = await docRepo().find({ where: { applicationId: In(apps.map((a) => a.id)) }, order: { createdAt: "ASC" } });
  for (const a of apps) {
    Object.assign(a, {
      employment: employment.find((e) => e.userId === a.tenantId) ?? null,
      documents: docs.filter((d) => d.applicationId === a.id),
    });
  }
};

// ── Get single (role-aware) ───────────────────────────────────────────────────
export const getApplicationService = async (id: string, userId: string, role: UserRole) => {
  const application = await appRepo().findOne({
    where: { id },
    relations: { property: true, unit: true, tenant: true },
  });
  if (!application) throw Object.assign(new Error("Application not found"), { statusCode: 404 });

  const isTenant = role === UserRole.TENANT && application.tenantId === userId;
  const isAgent = role === UserRole.AGENT && application.agentId === userId;
  const isAdmin = role === UserRole.ADMIN;

  // Landlord check: must own the property
  let isLandlord = false;
  if (role === UserRole.LANDLORD) {
    const property = await propertyRepo().findOne({ where: { id: application.propertyId } });
    isLandlord = property?.landlordId === userId;
  }

  if (!isTenant && !isAgent && !isLandlord && !isAdmin) {
    throw Object.assign(new Error("Application not found"), { statusCode: 404 });
  }

  if (!isTenant) await attachApplicantDetails([application]);
  return application;
};

// ── Update draft ──────────────────────────────────────────────────────────────
export const updateApplicationService = async (
  id: string,
  tenantId: string,
  data: Partial<Pick<Application, "moveInDate" | "leaseDurationMonths" | "reason">>,
) => {
  const application = await appRepo().findOne({ where: { id, tenantId } });
  if (!application) throw Object.assign(new Error("Application not found"), { statusCode: 404 });
  if (application.status !== ApplicationStatus.DRAFT) {
    throw Object.assign(new Error("Only draft applications can be updated"), { statusCode: 400 });
  }

  await appRepo().update(id, data as never);
  return appRepo().findOne({ where: { id } });
};

// ── Withdraw (status + soft-delete) ──────────────────────────────────────────
export const withdrawApplicationService = async (id: string, tenantId: string) => {
  const application = await appRepo().findOne({ where: { id, tenantId } });
  if (!application) throw Object.assign(new Error("Application not found"), { statusCode: 404 });
  if (
    application.status === ApplicationStatus.APPROVED ||
    application.status === ApplicationStatus.WITHDRAWN
  ) {
    throw Object.assign(
      new Error("Cannot withdraw an approved or already-withdrawn application"),
      { statusCode: 400 },
    );
  }

  await appRepo().update(id, { status: ApplicationStatus.WITHDRAWN } as never);
  await appRepo().softDelete(id);
};

// ── Patch status (landlord / admin) ──────────────────────────────────────────
export const patchApplicationStatusService = async (
  id: string,
  requesterId: string,
  role: UserRole,
  newStatus: ApplicationStatus,
) => {
  const application = await appRepo().findOne({
    where: { id },
    relations: { property: true, unit: true },
  });
  if (!application) throw Object.assign(new Error("Application not found"), { statusCode: 404 });

  // Ownership check
  const isAdmin = role === UserRole.ADMIN;
  if (!isAdmin) {
    const property = await propertyRepo().findOne({ where: { id: application.propertyId } });
    if (property?.landlordId !== requesterId) {
      throw Object.assign(new Error("Forbidden"), { statusCode: 403 });
    }
  }

  const allowed = ALLOWED_TRANSITIONS[application.status] ?? [];
  if (!allowed.includes(newStatus)) {
    throw Object.assign(
      new Error(`Cannot transition from ${application.status} to ${newStatus}`),
      { statusCode: 400 },
    );
  }

  await appRepo().update(id, { status: newStatus } as never);

  // Auto-create lease on approval
  if (newStatus === ApplicationStatus.APPROVED) {
    await _createLeaseOnApproval(application);
  }

  return appRepo().findOne({ where: { id } });
};

// Internal: build and save a Lease when application is approved
const _createLeaseOnApproval = async (application: Application) => {
  const property = await propertyRepo().findOne({ where: { id: application.propertyId } });
  if (!property) return;

  // Unit rent takes priority over base property price
  let monthlyRent = Number(property.basePrice);
  if (application.unitId) {
    const unit = await unitRepo().findOne({ where: { id: application.unitId } });
    if (unit) {
      monthlyRent = Number(unit.rentAmount);
      // Mark unit as reserved
      await unitRepo().update(application.unitId, { status: UnitStatus.RESERVED } as never);
      // Update available count on property
      const availableCount = await unitRepo().count({
        where: { propertyId: property.id, status: UnitStatus.AVAILABLE },
      });
      await propertyRepo().update(property.id, { availableUnits: availableCount } as never);
    }
  }

  const agreementFee = Math.round((monthlyRent * Number(property.agreementFeePercent)) / 100);
  const cautionFee = Math.round((monthlyRent * Number(property.cautionFeePercent)) / 100);

  const startDate = application.moveInDate
    ? new Date(application.moveInDate)
    : new Date();
  const endDate = new Date(startDate);
  endDate.setMonth(endDate.getMonth() + (application.leaseDurationMonths ?? 12));

  const existing = await leaseRepo().findOne({ where: { applicationId: application.id } });
  if (!existing) {
    const lease = leaseRepo().create({
      applicationId: application.id,
      tenantId: application.tenantId,
      propertyId: application.propertyId,
      landlordId: property.landlordId,
      status: LeaseStatus.PENDING_SIGNATURE,
      startDate,
      endDate,
      monthlyRent,
      agreementFee,
      cautionFee,
      ...(application.unitId && { unitId: application.unitId }),
    } as never);
    await leaseRepo().save(lease);
  }

  // Auto-reject other competing applications to same property+unit
  const competitors = await appRepo()
    .createQueryBuilder("a")
    .where("a.propertyId = :pid", { pid: application.propertyId })
    .andWhere("a.id != :id", { id: application.id })
    .andWhere("a.status NOT IN (:...terminal)", {
      terminal: [ApplicationStatus.REJECTED, ApplicationStatus.WITHDRAWN],
    })
    .getMany();

  for (const comp of competitors) {
    // Only reject same-unit competitors if unit is specified; otherwise reject all
    const sameUnit = !application.unitId || comp.unitId === application.unitId;
    if (sameUnit) {
      await appRepo().update(comp.id, { status: ApplicationStatus.REJECTED } as never);
    }
  }
};

// ── Documents ─────────────────────────────────────────────────────────────────
export interface AddDocumentData {
  type: ApplicationDocumentType;
  url: string;
  key: string;
}

export const addDocumentService = async (
  applicationId: string,
  tenantId: string,
  data: AddDocumentData,
) => {
  const application = await appRepo().findOne({ where: { id: applicationId, tenantId } });
  if (!application) throw Object.assign(new Error("Application not found"), { statusCode: 404 });
  if (application.status === ApplicationStatus.APPROVED) {
    throw Object.assign(new Error("Cannot modify an approved application"), { statusCode: 400 });
  }

  // Replace existing doc of same type
  await docRepo().delete({ applicationId, type: data.type });

  const doc = docRepo().create({ applicationId, ...data });
  return docRepo().save(doc);
};

export const listDocumentsService = async (
  applicationId: string,
  userId: string,
  role: UserRole,
) => {
  await getApplicationService(applicationId, userId, role);
  return docRepo().find({ where: { applicationId }, order: { createdAt: "ASC" } });
};

export const deleteDocumentService = async (
  applicationId: string,
  docId: string,
  tenantId: string,
) => {
  const application = await appRepo().findOne({ where: { id: applicationId, tenantId } });
  if (!application) throw Object.assign(new Error("Application not found"), { statusCode: 404 });

  const doc = await docRepo().findOne({ where: { id: docId, applicationId } });
  if (!doc) throw Object.assign(new Error("Document not found"), { statusCode: 404 });

  await docRepo().delete(docId);
};

// ── Lease for application ─────────────────────────────────────────────────────
export const getLeaseForApplicationService = async (
  applicationId: string,
  userId: string,
  role: UserRole,
) => {
  await getApplicationService(applicationId, userId, role);
  const lease = await leaseRepo().findOne({
    where: { applicationId },
    relations: { property: true, unit: true },
  });
  if (!lease) throw Object.assign(new Error("Lease not yet created"), { statusCode: 404 });
  return lease;
};

// ── Sign lease ────────────────────────────────────────────────────────────────
export const signLeaseService = async (
  applicationId: string,
  tenantId: string,
  signedName: string,
  ipAddress: string,
  userAgent: string,
) => {
  const lease = await leaseRepo().findOne({ where: { applicationId, tenantId } });
  if (!lease) throw Object.assign(new Error("Lease not found"), { statusCode: 404 });
  if (lease.status !== LeaseStatus.PENDING_SIGNATURE) {
    throw Object.assign(new Error("Lease is not awaiting signature"), { statusCode: 400 });
  }

  // Idempotency: already signed
  const existingSig = await sigRepo().findOne({ where: { leaseId: lease.id, tenantId } });
  if (existingSig) {
    throw Object.assign(new Error("Lease already signed"), { statusCode: 409 });
  }

  const sig = sigRepo().create({
    leaseId: lease.id,
    tenantId,
    signedName,
    ipAddress,
    userAgent,
    signedAt: new Date(),
  });
  await sigRepo().save(sig);

  // Activate lease + mark unit occupied
  await leaseRepo().update(lease.id, { status: LeaseStatus.ACTIVE } as never);
  if (lease.unitId) {
    await unitRepo().update(lease.unitId, { status: UnitStatus.OCCUPIED } as never);
    const availableCount = await unitRepo().count({
      where: { propertyId: lease.propertyId, status: UnitStatus.AVAILABLE },
    });
    await propertyRepo().update(lease.propertyId, { availableUnits: availableCount } as never);
  }

  return leaseRepo().findOne({ where: { id: lease.id } });
};

// ── Submit (draft -> submitted) ───────────────────────────────────────────────
export const submitApplicationService = async (id: string, tenantId: string) => {
  const application = await appRepo().findOne({ where: { id, tenantId } });
  if (!application) throw Object.assign(new Error("Application not found"), { statusCode: 404 });
  if (application.status !== ApplicationStatus.DRAFT)
    throw Object.assign(new Error("Only draft applications can be submitted"), { statusCode: 400 });

  const docs = await docRepo().find({ where: { applicationId: id } });
  const have = new Set(docs.map((d) => d.type as string));
  const missing = ["gov_id", "income_proof", "headshot"].filter((t) => !have.has(t));
  if (missing.length) throw Object.assign(new Error(`Missing documents: ${missing.join(", ")}`), { statusCode: 422 });

  await appRepo().update(id, { status: ApplicationStatus.SUBMITTED, step: 2 } as never);
  return appRepo().findOne({ where: { id } });
};
