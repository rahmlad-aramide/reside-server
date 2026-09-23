import { AppDataSource } from "../data-source.js";
import { Announcement, AnnouncementAudience } from "../entities/Announcement.js";
const repo = () => AppDataSource.getRepository(Announcement);
export const listAnnouncementsService = async (page, limit) => {
    const [data, total] = await repo().findAndCount({
        relations: { landlord: true, property: true },
        order: { createdAt: "DESC" },
        skip: (page - 1) * limit,
        take: limit,
    });
    return { data, total };
};
export const getAnnouncementService = async (id) => {
    const announcement = await repo().findOne({
        where: { id },
        relations: { landlord: true, property: true },
    });
    if (!announcement)
        throw Object.assign(new Error("Announcement not found"), { statusCode: 404 });
    return announcement;
};
export const createAnnouncementService = async (landlordId, params) => {
    const announcement = repo().create({
        landlordId,
        title: params.title,
        body: params.body,
        audience: params.audience ?? AnnouncementAudience.PROPERTY_TENANTS,
        ...(params.propertyId !== undefined && { propertyId: params.propertyId }),
        ...(params.unitId !== undefined && { unitId: params.unitId }),
        ...(params.scheduledAt !== undefined && { scheduledAt: params.scheduledAt }),
    });
    return repo().save(announcement);
};
export const updateAnnouncementService = async (landlordId, id, params) => {
    const announcement = await repo().findOne({ where: { id, landlordId } });
    if (!announcement)
        throw Object.assign(new Error("Announcement not found"), { statusCode: 404 });
    if (announcement.sentAt)
        throw Object.assign(new Error("Cannot edit a sent announcement"), { statusCode: 400 });
    await repo().update(id, params);
    return repo().findOne({ where: { id }, relations: { landlord: true, property: true } });
};
export const deleteAnnouncementService = async (landlordId, id) => {
    const announcement = await repo().findOne({ where: { id, landlordId } });
    if (!announcement)
        throw Object.assign(new Error("Announcement not found"), { statusCode: 404 });
    await repo().delete(id);
};
export const sendAnnouncementService = async (landlordId, id) => {
    const announcement = await repo().findOne({ where: { id, landlordId } });
    if (!announcement)
        throw Object.assign(new Error("Announcement not found"), { statusCode: 404 });
    if (announcement.sentAt)
        throw Object.assign(new Error("Announcement already sent"), { statusCode: 400 });
    await repo().update(id, { sentAt: new Date() });
    return repo().findOne({ where: { id }, relations: { landlord: true, property: true } });
};
//# sourceMappingURL=announcement.service.js.map