import { AppDataSource } from "../data-source.ts";
import { Announcement, AnnouncementAudience } from "../entities/Announcement.ts";

const repo = () => AppDataSource.getRepository(Announcement);

export const listAnnouncementsService = async (page: number, limit: number) => {
  const [data, total] = await repo().findAndCount({
    relations: { landlord: true, property: true },
    order: { createdAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
  });
  return { data, total };
};

export const getAnnouncementService = async (id: string) => {
  const announcement = await repo().findOne({
    where: { id },
    relations: { landlord: true, property: true },
  });
  if (!announcement) throw Object.assign(new Error("Announcement not found"), { statusCode: 404 });
  return announcement;
};

export const createAnnouncementService = async (
  landlordId: string,
  params: {
    title: string;
    body: string;
    audience?: AnnouncementAudience;
    propertyId?: string;
    unitId?: string;
    scheduledAt?: Date;
  },
) => {
  const announcement = repo().create({
    landlordId,
    title: params.title,
    body: params.body,
    audience: params.audience ?? AnnouncementAudience.PROPERTY_TENANTS,
    ...(params.propertyId !== undefined && { propertyId: params.propertyId }),
    ...(params.unitId !== undefined && { unitId: params.unitId }),
    ...(params.scheduledAt !== undefined && { scheduledAt: params.scheduledAt }),
  } as never) as unknown as Announcement;
  return repo().save(announcement);
};

export const updateAnnouncementService = async (
  landlordId: string,
  id: string,
  params: Partial<Pick<Announcement, "title" | "body" | "audience" | "scheduledAt">>,
) => {
  const announcement = await repo().findOne({ where: { id, landlordId } });
  if (!announcement) throw Object.assign(new Error("Announcement not found"), { statusCode: 404 });
  if (announcement.sentAt) throw Object.assign(new Error("Cannot edit a sent announcement"), { statusCode: 400 });
  await repo().update(id, params as never);
  return repo().findOne({ where: { id }, relations: { landlord: true, property: true } });
};

export const deleteAnnouncementService = async (landlordId: string, id: string) => {
  const announcement = await repo().findOne({ where: { id, landlordId } });
  if (!announcement) throw Object.assign(new Error("Announcement not found"), { statusCode: 404 });
  await repo().delete(id);
};

export const sendAnnouncementService = async (landlordId: string, id: string) => {
  const announcement = await repo().findOne({ where: { id, landlordId } });
  if (!announcement) throw Object.assign(new Error("Announcement not found"), { statusCode: 404 });
  if (announcement.sentAt) throw Object.assign(new Error("Announcement already sent"), { statusCode: 400 });
  await repo().update(id, { sentAt: new Date() } as never);
  return repo().findOne({ where: { id }, relations: { landlord: true, property: true } });
};
