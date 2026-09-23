import { AppDataSource } from "../data-source.ts";
import { ListingAlert } from "../entities/ListingAlert.ts";

const repo = () => AppDataSource.getRepository(ListingAlert);

export const listListingAlertsService = async (userId: string) => {
  return repo().find({ where: { userId, isActive: true }, order: { createdAt: "DESC" } });
};

export const createListingAlertService = async (
  userId: string,
  params: {
    state?: string;
    lga?: string;
    minPrice?: number;
    maxPrice?: number;
    propertyTypes?: string[];
  },
) => {
  const alert = repo().create({
    userId,
    ...(params.state !== undefined && { state: params.state }),
    ...(params.lga !== undefined && { lga: params.lga }),
    ...(params.minPrice !== undefined && { minPrice: params.minPrice }),
    ...(params.maxPrice !== undefined && { maxPrice: params.maxPrice }),
    ...(params.propertyTypes !== undefined && { propertyTypes: params.propertyTypes }),
    isActive: true,
  } as never) as unknown as ListingAlert;
  return repo().save(alert);
};

export const updateListingAlertService = async (
  userId: string,
  id: string,
  params: Partial<Pick<ListingAlert, "state" | "lga" | "minPrice" | "maxPrice" | "propertyTypes" | "isActive">>,
) => {
  const alert = await repo().findOne({ where: { id, userId } });
  if (!alert) throw Object.assign(new Error("Listing alert not found"), { statusCode: 404 });
  await repo().update(id, params as never);
  return repo().findOne({ where: { id } });
};

export const deleteListingAlertService = async (userId: string, id: string) => {
  const alert = await repo().findOne({ where: { id, userId } });
  if (!alert) throw Object.assign(new Error("Listing alert not found"), { statusCode: 404 });
  await repo().delete(id);
};
