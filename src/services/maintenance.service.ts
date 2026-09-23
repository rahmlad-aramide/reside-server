import { AppDataSource } from "../data-source.ts";
import { MaintenanceRequest, MaintenanceCategory, MaintenanceStatus } from "../entities/MaintenanceRequest.ts";
import { Property } from "../entities/Property.ts";
import { UserRole } from "../entities/User.ts";

const repo = () => AppDataSource.getRepository(MaintenanceRequest);

export const createMaintenanceService = async (
  tenantId: string,
  params: {
    propertyId: string;
    category: MaintenanceCategory;
    description: string;
    photoUrls?: string[] | undefined;
  },
) => {
  const property = await AppDataSource.getRepository(Property).findOne({
    where: { id: params.propertyId },
  });
  if (!property) throw Object.assign(new Error("Property not found"), { statusCode: 404 });

  const request = repo().create({
    tenantId,
    propertyId: params.propertyId,
    category: params.category,
    description: params.description,
    status: MaintenanceStatus.SUBMITTED,
    ...(params.photoUrls !== undefined && { photoUrls: params.photoUrls }),
  } as never) as unknown as MaintenanceRequest;

  return repo().save(request);
};

export const listMaintenanceService = async (
  userId: string,
  role: UserRole,
  page: number,
  limit: number,
) => {
  const qb = repo()
    .createQueryBuilder("m")
    .orderBy("m.createdAt", "DESC")
    .skip((page - 1) * limit)
    .take(limit);

  if (role === UserRole.TENANT) {
    qb.where("m.tenantId = :userId", { userId });
  } else if (role === UserRole.LANDLORD) {
    qb.innerJoin(Property, "p", "p.id = m.propertyId AND p.landlordId = :userId", { userId });
  }
  // Admin and agent see all

  const [data, total] = await qb.getManyAndCount();
  return { data, total };
};

export const getMaintenanceService = async (id: string, userId: string, role: UserRole) => {
  const request = await repo().findOne({ where: { id } });
  if (!request) throw Object.assign(new Error("Request not found"), { statusCode: 404 });
  if (role === UserRole.ADMIN || role === UserRole.AGENT) return request;
  if (request.tenantId === userId) return request;

  if (role === UserRole.LANDLORD) {
    const property = await AppDataSource.getRepository(Property).findOne({
      where: { id: request.propertyId },
    });
    if (property?.landlordId === userId) return request;
  }

  throw Object.assign(new Error("Access denied"), { statusCode: 403 });
};

export const patchMaintenanceStatusService = async (
  id: string,
  userId: string,
  role: UserRole,
  status: MaintenanceStatus,
) => {
  const request = await repo().findOne({ where: { id } });
  if (!request) throw Object.assign(new Error("Request not found"), { statusCode: 404 });

  if (role !== UserRole.ADMIN && role !== UserRole.AGENT) {
    const property = await AppDataSource.getRepository(Property).findOne({
      where: { id: request.propertyId },
    });
    if (property?.landlordId !== userId)
      throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  }

  await repo().update(id, { status } as never);
  return repo().findOne({ where: { id } });
};
