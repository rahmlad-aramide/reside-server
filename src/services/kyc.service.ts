import { AppDataSource } from "../data-source.ts";
import { KycApplication, KycStatus } from "../entities/KycApplication.ts";
import { UserRole } from "../entities/User.ts";

const kycRepo = () => AppDataSource.getRepository(KycApplication);

export const getOrCreateKycService = async (userId: string, role: UserRole) => {
  const existing = await kycRepo().findOne({ where: { userId, role } });
  if (existing) return existing;

  const application = kycRepo().create({ userId, role, status: KycStatus.DRAFT, currentStep: 1 });
  return kycRepo().save(application);
};

export const getKycStatusService = async (userId: string) => {
  return kycRepo().find({ where: { userId }, order: { createdAt: "DESC" } });
};

export const getKycByIdService = async (id: string, userId?: string) => {
  const where = userId ? { id, userId } : { id };
  const application = await kycRepo().findOne({ where });
  if (!application) throw Object.assign(new Error("KYC application not found"), { statusCode: 404 });
  return application;
};

export const updatePersonalInfoService = async (userId: string, role: UserRole, nin: string) => {
  const application = await getOrCreateKycService(userId, role);

  if (application.status === KycStatus.APPROVED) {
    throw Object.assign(new Error("Cannot modify an approved KYC application"), { statusCode: 400 });
  }

  await kycRepo().update(application.id, { nin, currentStep: Math.max(application.currentStep, 2) });
  return kycRepo().findOneBy({ id: application.id });
};

export const updateBusinessInfoService = async (
  userId: string,
  data: {
    companyName: string;
    cacNumber: string;
    officeAddress: string;
    numberOfProperties?: number;
  },
) => {
  const application = await kycRepo().findOne({
    where: { userId, role: UserRole.AGENT },
  });
  if (!application) throw Object.assign(new Error("KYC application not found"), { statusCode: 404 });
  if (application.status === KycStatus.APPROVED) {
    throw Object.assign(new Error("Cannot modify an approved KYC application"), { statusCode: 400 });
  }

  await kycRepo().update(application.id, {
    ...data,
    currentStep: Math.max(application.currentStep, 3),
  });
  return kycRepo().findOneBy({ id: application.id });
};

export const updatePropertyDetailsService = async (
  userId: string,
  role: UserRole,
  propertyDetails: Record<string, unknown>[],
) => {
  const application = await kycRepo().findOne({ where: { userId, role } });
  if (!application) throw Object.assign(new Error("KYC application not found"), { statusCode: 404 });
  if (application.status === KycStatus.APPROVED) {
    throw Object.assign(new Error("Cannot modify an approved KYC application"), { statusCode: 400 });
  }

  // Cast needed: TypeORM's _QueryDeepPartialEntity is too narrow for jsonb arrays
  await kycRepo().update(application.id, {
    propertyDetails: propertyDetails as never,
    currentStep: Math.max(application.currentStep, 3),
  });
  return kycRepo().findOneBy({ id: application.id });
};

export const addDocumentService = async (
  userId: string,
  role: UserRole,
  document: { type: string; url: string; key: string },
) => {
  const application = await kycRepo().findOne({ where: { userId, role } });
  if (!application) throw Object.assign(new Error("KYC application not found"), { statusCode: 404 });
  if (application.status === KycStatus.APPROVED) {
    throw Object.assign(new Error("Cannot modify an approved KYC application"), { statusCode: 400 });
  }

  const existing = application.documents ?? [];
  const updated = [...existing.filter((d) => d.type !== document.type), { ...document, uploadedAt: new Date() }];
  await kycRepo().update(application.id, { documents: updated });
  return kycRepo().findOneBy({ id: application.id });
};

export const submitKycService = async (userId: string, role: UserRole) => {
  const application = await kycRepo().findOne({ where: { userId, role } });
  if (!application) throw Object.assign(new Error("KYC application not found"), { statusCode: 404 });

  if (application.status !== KycStatus.DRAFT && application.status !== KycStatus.INFO_REQUESTED) {
    throw Object.assign(new Error("Application is already submitted"), { statusCode: 400 });
  }

  await kycRepo().update(application.id, {
    status: KycStatus.SUBMITTED,
    submittedAt: new Date(),
  });
  return kycRepo().findOneBy({ id: application.id });
};

export const adminReviewKycService = async (
  id: string,
  data: { status: "approved" | "rejected" | "info_requested"; rejectionReason?: string; adminNote?: string },
) => {
  const application = await kycRepo().findOneBy({ id });
  if (!application) throw Object.assign(new Error("KYC application not found"), { statusCode: 404 });

  const statusMap: Record<string, KycStatus> = {
    approved: KycStatus.APPROVED,
    rejected: KycStatus.REJECTED,
    info_requested: KycStatus.INFO_REQUESTED,
  };

  const update: Record<string, unknown> = { status: statusMap[data.status], reviewedAt: new Date() };
  if (data.rejectionReason !== undefined) update["rejectionReason"] = data.rejectionReason;
  if (data.adminNote !== undefined) update["adminNote"] = data.adminNote;

  await kycRepo().update(id, update as never);
  return kycRepo().findOneBy({ id });
};

export const listPendingKycService = async (page: number, limit: number) => {
  const [items, total] = await kycRepo().findAndCount({
    where: { status: KycStatus.SUBMITTED },
    order: { submittedAt: "ASC" },
    skip: (page - 1) * limit,
    take: limit,
    relations: { user: true },
  });
  return { items, total };
};
