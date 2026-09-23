import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { PropertyStatus, PropertyType, PropertyPurpose } from "../entities/Property.js";
const param = (req, key) => req.params[key];
import { FloorPlanType } from "../entities/FloorPlan.js";
import { UnitType } from "../entities/PropertyUnit.js";
import { UserRole } from "../entities/User.js";
import { listPropertiesService, listFeaturedService, listNewService, listMyPropertiesService, getPropertyService, createPropertyService, updatePropertyService, deletePropertyService, patchPropertyStatusService, featurePropertyService, getPriceHistoryService, attachPhotosService, listPhotosService, deletePhotoService, attachFloorPlanService, deleteFloorPlanService, listUnitsService, getUnitService, createUnitService, updateUnitService, deleteUnitService, } from "../services/property.service.js";
// ── List / search ─────────────────────────────────────────────────────────────
export const listProperties = async (req, res, next) => {
    try {
        const q = req.query;
        const page = Number(q["page"] ?? 1);
        const limit = Number(q["limit"] ?? 20);
        const sort = q["sort"] ?? "createdAt";
        const order = (q["order"] ?? "desc");
        const opts = { page, limit, sort, order };
        if (q["type"])
            opts.type = q["type"];
        if (q["purpose"])
            opts.purpose = q["purpose"];
        if (q["state"])
            opts.state = q["state"];
        if (q["lga"])
            opts.lga = q["lga"];
        if (q["minPrice"] !== undefined)
            opts.minPrice = Number(q["minPrice"]);
        if (q["maxPrice"] !== undefined)
            opts.maxPrice = Number(q["maxPrice"]);
        if (q["amenities"])
            opts.amenities = q["amenities"];
        const { data, total } = await listPropertiesService(opts);
        handleResponse(res, 200, "Properties fetched", data, {
            page: Number(page),
            limit: Number(limit),
            total,
        });
    }
    catch (err) {
        next(err);
    }
};
export const listFeatured = async (_req, res, next) => {
    try {
        const data = await listFeaturedService();
        handleResponse(res, 200, "Featured properties", data);
    }
    catch (err) {
        next(err);
    }
};
export const listNew = async (_req, res, next) => {
    try {
        const data = await listNewService();
        handleResponse(res, 200, "Newest listings", data);
    }
    catch (err) {
        next(err);
    }
};
export const listMine = async (req, res, next) => {
    try {
        const { page = "1", limit = "20" } = req.query;
        const { data, total } = await listMyPropertiesService(req.user.id, Number(page), Number(limit));
        handleResponse(res, 200, "Your properties", data, {
            page: Number(page),
            limit: Number(limit),
            total,
        });
    }
    catch (err) {
        next(err);
    }
};
// ── Single property ───────────────────────────────────────────────────────────
export const getProperty = async (req, res, next) => {
    try {
        const property = await getPropertyService(param(req, "id"), req.user?.id, req.user?.role);
        handleResponse(res, 200, "Property fetched", property);
    }
    catch (err) {
        next(err);
    }
};
// ── CRUD ──────────────────────────────────────────────────────────────────────
export const createProperty = async (req, res, next) => {
    try {
        const property = await createPropertyService(req.user.id, req.body);
        handleResponse(res, 201, "Property created", property);
    }
    catch (err) {
        next(err);
    }
};
export const updateProperty = async (req, res, next) => {
    try {
        const property = await updatePropertyService(param(req, "id"), req.user.id, req.user.role, req.body);
        handleResponse(res, 200, "Property updated", property);
    }
    catch (err) {
        next(err);
    }
};
export const deleteProperty = async (req, res, next) => {
    try {
        await deletePropertyService(param(req, "id"), req.user.id, req.user.role);
        handleResponse(res, 200, "Property deleted", null);
    }
    catch (err) {
        next(err);
    }
};
export const patchStatus = async (req, res, next) => {
    try {
        const property = await patchPropertyStatusService(param(req, "id"), req.user.id, req.user.role, req.body.status);
        handleResponse(res, 200, "Status updated", property);
    }
    catch (err) {
        next(err);
    }
};
export const featureProperty = async (req, res, next) => {
    try {
        const property = await featurePropertyService(param(req, "id"));
        handleResponse(res, 200, "Feature toggled", property);
    }
    catch (err) {
        next(err);
    }
};
// ── Price history ─────────────────────────────────────────────────────────────
export const getPriceHistory = async (req, res, next) => {
    try {
        const history = await getPriceHistoryService(param(req, "id"));
        handleResponse(res, 200, "Price history fetched", history);
    }
    catch (err) {
        next(err);
    }
};
// ── Photos ────────────────────────────────────────────────────────────────────
export const attachPhotos = async (req, res, next) => {
    try {
        const photos = await attachPhotosService(param(req, "id"), req.user.id, req.user.role, req.body.photos);
        handleResponse(res, 200, "Photos attached", photos);
    }
    catch (err) {
        next(err);
    }
};
export const listPhotos = async (req, res, next) => {
    try {
        const photos = await listPhotosService(param(req, "id"));
        handleResponse(res, 200, "Photos fetched", photos);
    }
    catch (err) {
        next(err);
    }
};
export const deletePhoto = async (req, res, next) => {
    try {
        await deletePhotoService(param(req, "id"), param(req, "photoId"), req.user.id, req.user.role);
        handleResponse(res, 200, "Photo deleted", null);
    }
    catch (err) {
        next(err);
    }
};
// ── Floor plans ───────────────────────────────────────────────────────────────
export const attachFloorPlan = async (req, res, next) => {
    try {
        const plan = await attachFloorPlanService(param(req, "id"), req.user.id, req.user.role, {
            url: req.body.url,
            key: req.body.key,
            type: req.body.type,
        });
        handleResponse(res, 200, "Floor plan attached", plan);
    }
    catch (err) {
        next(err);
    }
};
export const deleteFloorPlan = async (req, res, next) => {
    try {
        await deleteFloorPlanService(param(req, "id"), param(req, "planId"), req.user.id, req.user.role);
        handleResponse(res, 200, "Floor plan deleted", null);
    }
    catch (err) {
        next(err);
    }
};
// ── Property units ────────────────────────────────────────────────────────────
export const listUnits = async (req, res, next) => {
    try {
        const units = await listUnitsService(param(req, "id"));
        handleResponse(res, 200, "Units fetched", units);
    }
    catch (err) {
        next(err);
    }
};
export const getUnit = async (req, res, next) => {
    try {
        const unit = await getUnitService(param(req, "id"), param(req, "unitId"));
        handleResponse(res, 200, "Unit fetched", unit);
    }
    catch (err) {
        next(err);
    }
};
export const createUnit = async (req, res, next) => {
    try {
        const unit = await createUnitService(param(req, "id"), req.user.id, {
            unitName: req.body.unitName,
            floor: req.body.floor,
            type: req.body.type,
            rentAmount: req.body.rentAmount,
            bedroomCount: req.body.bedroomCount,
            bathroomCount: req.body.bathroomCount,
            isFurnished: req.body.isFurnished,
            description: req.body.description,
        });
        handleResponse(res, 201, "Unit created", unit);
    }
    catch (err) {
        next(err);
    }
};
export const updateUnit = async (req, res, next) => {
    try {
        const unit = await updateUnitService(param(req, "id"), param(req, "unitId"), req.user.id, req.body);
        handleResponse(res, 200, "Unit updated", unit);
    }
    catch (err) {
        next(err);
    }
};
export const deleteUnit = async (req, res, next) => {
    try {
        await deleteUnitService(param(req, "id"), param(req, "unitId"), req.user.id);
        handleResponse(res, 200, "Unit deleted", null);
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=property.controller.js.map