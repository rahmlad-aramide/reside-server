import { AppDataSource } from "../data-source.js";
import { ListingAlert } from "../entities/ListingAlert.js";
const repo = () => AppDataSource.getRepository(ListingAlert);
export const listListingAlertsService = async (userId) => {
    return repo().find({ where: { userId, isActive: true }, order: { createdAt: "DESC" } });
};
export const createListingAlertService = async (userId, params) => {
    const alert = repo().create({
        userId,
        ...(params.state !== undefined && { state: params.state }),
        ...(params.lga !== undefined && { lga: params.lga }),
        ...(params.minPrice !== undefined && { minPrice: params.minPrice }),
        ...(params.maxPrice !== undefined && { maxPrice: params.maxPrice }),
        ...(params.propertyTypes !== undefined && { propertyTypes: params.propertyTypes }),
        isActive: true,
    });
    return repo().save(alert);
};
export const updateListingAlertService = async (userId, id, params) => {
    const alert = await repo().findOne({ where: { id, userId } });
    if (!alert)
        throw Object.assign(new Error("Listing alert not found"), { statusCode: 404 });
    await repo().update(id, params);
    return repo().findOne({ where: { id } });
};
export const deleteListingAlertService = async (userId, id) => {
    const alert = await repo().findOne({ where: { id, userId } });
    if (!alert)
        throw Object.assign(new Error("Listing alert not found"), { statusCode: 404 });
    await repo().delete(id);
};
//# sourceMappingURL=listing-alert.service.js.map