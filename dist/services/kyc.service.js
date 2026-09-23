import { AppDataSource } from "../data-source.js";
import { KycApplication, KycStatus } from "../entities/KycApplication.js";
import { UserRole } from "../entities/User.js";
const kycRepo = () => AppDataSource.getRepository(KycApplication);
export const getOrCreateKycService = async (userId, role) => {
    const existing = await kycRepo().findOne({ where: { userId, role } });
    if (existing)
        return existing;
    const application = kycRepo().create({ userId, role, status: KycStatus.DRAFT, currentStep: 1 });
    return kycRepo().save(application);
};
export const getKycStatusService = async (userId) => {
    return kycRepo().find({ where: { userId }, order: { createdAt: "DESC" } });
};
export const getKycByIdService = async (id, userId) => {
    const where = userId ? { id, userId } : { id };
    const application = await kycRepo().findOne({ where });
    if (!application)
        throw Object.assign(new Error("KYC application not found"), { statusCode: 404 });
    return application;
};
export const updatePersonalInfoService = async (userId, role, nin) => {
    const application = await getOrCreateKycService(userId, role);
    if (application.status === KycStatus.APPROVED) {
        throw Object.assign(new Error("Cannot modify an approved KYC application"), { statusCode: 400 });
    }
    await kycRepo().update(application.id, { nin, currentStep: Math.max(application.currentStep, 2) });
    return kycRepo().findOneBy({ id: application.id });
};
export const updateBusinessInfoService = async (userId, data) => {
    const application = await kycRepo().findOne({
        where: { userId, role: UserRole.AGENT },
    });
    if (!application)
        throw Object.assign(new Error("KYC application not found"), { statusCode: 404 });
    if (application.status === KycStatus.APPROVED) {
        throw Object.assign(new Error("Cannot modify an approved KYC application"), { statusCode: 400 });
    }
    await kycRepo().update(application.id, {
        ...data,
        currentStep: Math.max(application.currentStep, 3),
    });
    return kycRepo().findOneBy({ id: application.id });
};
export const updatePropertyDetailsService = async (userId, role, propertyDetails) => {
    const application = await kycRepo().findOne({ where: { userId, role } });
    if (!application)
        throw Object.assign(new Error("KYC application not found"), { statusCode: 404 });
    if (application.status === KycStatus.APPROVED) {
        throw Object.assign(new Error("Cannot modify an approved KYC application"), { statusCode: 400 });
    }
    // Cast needed: TypeORM's _QueryDeepPartialEntity is too narrow for jsonb arrays
    await kycRepo().update(application.id, {
        propertyDetails: propertyDetails,
        currentStep: Math.max(application.currentStep, 3),
    });
    return kycRepo().findOneBy({ id: application.id });
};
export const addDocumentService = async (userId, role, document) => {
    const application = await kycRepo().findOne({ where: { userId, role } });
    if (!application)
        throw Object.assign(new Error("KYC application not found"), { statusCode: 404 });
    if (application.status === KycStatus.APPROVED) {
        throw Object.assign(new Error("Cannot modify an approved KYC application"), { statusCode: 400 });
    }
    const existing = application.documents ?? [];
    const updated = [...existing.filter((d) => d.type !== document.type), { ...document, uploadedAt: new Date() }];
    await kycRepo().update(application.id, { documents: updated });
    return kycRepo().findOneBy({ id: application.id });
};
export const submitKycService = async (userId, role) => {
    const application = await kycRepo().findOne({ where: { userId, role } });
    if (!application)
        throw Object.assign(new Error("KYC application not found"), { statusCode: 404 });
    if (application.status !== KycStatus.DRAFT && application.status !== KycStatus.INFO_REQUESTED) {
        throw Object.assign(new Error("Application is already submitted"), { statusCode: 400 });
    }
    await kycRepo().update(application.id, {
        status: KycStatus.SUBMITTED,
        submittedAt: new Date(),
    });
    return kycRepo().findOneBy({ id: application.id });
};
export const adminReviewKycService = async (id, data) => {
    const application = await kycRepo().findOneBy({ id });
    if (!application)
        throw Object.assign(new Error("KYC application not found"), { statusCode: 404 });
    const statusMap = {
        approved: KycStatus.APPROVED,
        rejected: KycStatus.REJECTED,
        info_requested: KycStatus.INFO_REQUESTED,
    };
    const update = { status: statusMap[data.status], reviewedAt: new Date() };
    if (data.rejectionReason !== undefined)
        update["rejectionReason"] = data.rejectionReason;
    if (data.adminNote !== undefined)
        update["adminNote"] = data.adminNote;
    await kycRepo().update(id, update);
    return kycRepo().findOneBy({ id });
};
export const listPendingKycService = async (page, limit) => {
    const [items, total] = await kycRepo().findAndCount({
        where: { status: KycStatus.SUBMITTED },
        order: { submittedAt: "ASC" },
        skip: (page - 1) * limit,
        take: limit,
        relations: { user: true },
    });
    return { items, total };
};
//# sourceMappingURL=kyc.service.js.map