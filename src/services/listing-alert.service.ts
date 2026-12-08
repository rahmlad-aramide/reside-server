import { AppDataSource } from "../data-source.ts";
import { ListingAlert } from "../entities/ListingAlert.ts";
import { Property, PropertyStatus } from "../entities/Property.ts";
import type { SelectQueryBuilder } from "typeorm";

const repo = () => AppDataSource.getRepository(ListingAlert);

const propRepo = () => AppDataSource.getRepository(Property);

// Published / for-sale properties that fit an alert's location, price range and property types.
const matchingQuery = (alert: ListingAlert): SelectQueryBuilder<Property> => {
  const qb = propRepo()
    .createQueryBuilder("p")
    .where("p.status IN (:...statuses)", { statuses: [PropertyStatus.PUBLISHED, PropertyStatus.FOR_SALE] });
  if (alert.state) qb.andWhere("LOWER(p.state) = LOWER(:state)", { state: alert.state });
  if (alert.lga) qb.andWhere("LOWER(p.lga) = LOWER(:lga)", { lga: alert.lga });
  if (alert.minPrice != null) qb.andWhere("p.basePrice >= :min", { min: alert.minPrice });
  if (alert.maxPrice != null) qb.andWhere("p.basePrice <= :max", { max: alert.maxPrice });
  if (alert.propertyTypes?.length) qb.andWhere("p.type IN (:...types)", { types: alert.propertyTypes });
  return qb;
};

/** Active alerts, each with `matchCount` = how many live properties currently match it. */
export const listListingAlertsService = async (userId: string) => {
  const alerts = await repo().find({ where: { userId, isActive: true }, order: { createdAt: "DESC" } });
  return Promise.all(alerts.map(async (a) => ({ ...a, matchCount: await matchingQuery(a).getCount() })));
};

/** Most recently listed properties matching any of the user's active alerts. */
export const listAlertMatchesService = async (userId: string, limit = 10) => {
  const alerts = await repo().find({ where: { userId, isActive: true } });
  const seen = new Map<string, Property>();
  for (const a of alerts) {
    for (const p of await matchingQuery(a).orderBy("p.createdAt", "DESC").take(limit).getMany()) seen.set(p.id, p);
  }
  return [...seen.values()].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).slice(0, limit);
};

export const createListingAlertService = async (
  userId: string,
  params: {
    state?: string;
    lga?: string;
    minPrice?: number;
    maxPrice?: number;
    propertyTypes?: string[];
    titleType?: string;
    channels?: string[];
  },
) => {
  const alert = repo().create({
    userId,
    ...(params.state !== undefined && { state: params.state }),
    ...(params.lga !== undefined && { lga: params.lga }),
    ...(params.minPrice !== undefined && { minPrice: params.minPrice }),
    ...(params.maxPrice !== undefined && { maxPrice: params.maxPrice }),
    ...(params.propertyTypes !== undefined && { propertyTypes: params.propertyTypes }),
    ...(params.titleType !== undefined && { titleType: params.titleType }),
    ...(params.channels !== undefined && { channels: params.channels }),
    isActive: true,
  } as never) as unknown as ListingAlert;
  return repo().save(alert);
};

export const updateListingAlertService = async (
  userId: string,
  id: string,
  params: Partial<Pick<ListingAlert, "state" | "lga" | "minPrice" | "maxPrice" | "propertyTypes" | "titleType" | "channels" | "isActive">>,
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
