import { type Request, type Response, type NextFunction } from "express";
import { handleResponse } from "../utils/response.utils.ts";
import { PropertyStatus, PropertyType, PropertyPurpose } from "../entities/Property.ts";

const param = (req: Request, key: string): string => req.params[key] as string;
import { FloorPlanType } from "../entities/FloorPlan.ts";
import { UnitType } from "../entities/PropertyUnit.ts";
import { UserRole } from "../entities/User.ts";
import {
  listPropertiesService,
  listFeaturedService,
  listNewService,
  listMyPropertiesService,
  getPropertyService,
  createPropertyService,
  updatePropertyService,
  deletePropertyService,
  patchPropertyStatusService,
  featurePropertyService,
  getPriceHistoryService,
  attachPhotosService,
  listPhotosService,
  listFloorPlansService,
  deletePhotoService,
  attachFloorPlanService,
  deleteFloorPlanService,
  listUnitsService,
  getUnitService,
  createUnitService,
  updateUnitService,
  deleteUnitService,
} from "../services/property.service.ts";

// ── List / search ─────────────────────────────────────────────────────────────
export const listProperties = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const q = req.query as Record<string, string | undefined>;
    const page = Number(q["page"] ?? 1);
    const limit = Number(q["limit"] ?? 20);
    const sort = q["sort"] ?? "createdAt";
    const order = (q["order"] ?? "desc") as "asc" | "desc";

    const opts: import("../services/property.service.ts").ListPropertiesOptions = { page, limit, sort, order };
    if (q["type"]) opts.type = q["type"] as PropertyType;
    if (q["purpose"]) opts.purpose = q["purpose"] as PropertyPurpose;
    if (q["state"]) opts.state = q["state"];
    if (q["lga"]) opts.lga = q["lga"];
    if (q["minPrice"] !== undefined) opts.minPrice = Number(q["minPrice"]);
    if (q["maxPrice"] !== undefined) opts.maxPrice = Number(q["maxPrice"]);
    if (q["amenities"]) opts.amenities = q["amenities"];

    const { data, total } = await listPropertiesService(opts);

    handleResponse(res, 200, "Properties fetched", data, {
      page: Number(page),
      limit: Number(limit),
      total,
    });
  } catch (err) {
    next(err);
  }
};

export const listFeatured = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await listFeaturedService();
    handleResponse(res, 200, "Featured properties", data);
  } catch (err) {
    next(err);
  }
};

export const listNew = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await listNewService();
    handleResponse(res, 200, "Newest listings", data);
  } catch (err) {
    next(err);
  }
};

export const listMine = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page = "1", limit = "20" } = req.query as Record<string, string>;
    const { data, total } = await listMyPropertiesService(
      req.user!.id,
      Number(page),
      Number(limit),
    );
    handleResponse(res, 200, "Your properties", data, {
      page: Number(page),
      limit: Number(limit),
      total,
    });
  } catch (err) {
    next(err);
  }
};

// ── Single property ───────────────────────────────────────────────────────────
export const getProperty = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const property = await getPropertyService(
      param(req, "id"),
      req.user?.id,
      req.user?.role as UserRole | undefined,
    );
    handleResponse(res, 200, "Property fetched", property);
  } catch (err) {
    next(err);
  }
};

// ── CRUD ──────────────────────────────────────────────────────────────────────
export const createProperty = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const property = await createPropertyService(req.user!.id, req.body as never);
    handleResponse(res, 201, "Property created", property);
  } catch (err) {
    next(err);
  }
};

export const updateProperty = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const property = await updatePropertyService(
      param(req, "id"),
      req.user!.id,
      req.user!.role as UserRole,
      req.body as never,
    );
    handleResponse(res, 200, "Property updated", property);
  } catch (err) {
    next(err);
  }
};

export const deleteProperty = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deletePropertyService(param(req, "id"), req.user!.id, req.user!.role as UserRole);
    handleResponse(res, 200, "Property deleted", null);
  } catch (err) {
    next(err);
  }
};

export const patchStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const property = await patchPropertyStatusService(
      param(req, "id"),
      req.user!.id,
      req.user!.role as UserRole,
      req.body.status as PropertyStatus,
    );
    handleResponse(res, 200, "Status updated", property);
  } catch (err) {
    next(err);
  }
};

export const featureProperty = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const property = await featurePropertyService(param(req, "id"));
    handleResponse(res, 200, "Feature toggled", property);
  } catch (err) {
    next(err);
  }
};

// ── Price history ─────────────────────────────────────────────────────────────
export const getPriceHistory = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const history = await getPriceHistoryService(param(req, "id"));
    handleResponse(res, 200, "Price history fetched", history);
  } catch (err) {
    next(err);
  }
};

// ── Photos ────────────────────────────────────────────────────────────────────
export const attachPhotos = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const photos = await attachPhotosService(
      param(req, "id"),
      req.user!.id,
      req.user!.role as UserRole,
      req.body.photos as never,
    );
    handleResponse(res, 200, "Photos attached", photos);
  } catch (err) {
    next(err);
  }
};

export const listFloorPlans = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const plans = await listFloorPlansService(param(req, "id"));
    handleResponse(res, 200, "Floor plans fetched", plans);
  } catch (err) { next(err); }
};

export const listPhotos = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const photos = await listPhotosService(param(req, "id"));
    handleResponse(res, 200, "Photos fetched", photos);
  } catch (err) {
    next(err);
  }
};

export const deletePhoto = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deletePhotoService(
      param(req, "id"),
      param(req, "photoId"),
      req.user!.id,
      req.user!.role as UserRole,
    );
    handleResponse(res, 200, "Photo deleted", null);
  } catch (err) {
    next(err);
  }
};

// ── Floor plans ───────────────────────────────────────────────────────────────
export const attachFloorPlan = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const plan = await attachFloorPlanService(
      param(req, "id"),
      req.user!.id,
      req.user!.role as UserRole,
      {
        url: req.body.url as string,
        key: req.body.key as string,
        type: req.body.type as FloorPlanType | undefined,
      },
    );
    handleResponse(res, 200, "Floor plan attached", plan);
  } catch (err) {
    next(err);
  }
};

export const deleteFloorPlan = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteFloorPlanService(
      param(req, "id"),
      param(req, "planId"),
      req.user!.id,
      req.user!.role as UserRole,
    );
    handleResponse(res, 200, "Floor plan deleted", null);
  } catch (err) {
    next(err);
  }
};

// ── Property units ────────────────────────────────────────────────────────────
export const listUnits = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const units = await listUnitsService(param(req, "id"));
    handleResponse(res, 200, "Units fetched", units);
  } catch (err) {
    next(err);
  }
};

export const getUnit = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const unit = await getUnitService(param(req, "id"), param(req, "unitId"));
    handleResponse(res, 200, "Unit fetched", unit);
  } catch (err) {
    next(err);
  }
};

export const createUnit = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const unit = await createUnitService(
      param(req, "id"),
      req.user!.id,
      {
        unitName: req.body.unitName as string,
        floor: req.body.floor as number | undefined,
        type: req.body.type as UnitType,
        rentAmount: req.body.rentAmount as number,
        bedroomCount: req.body.bedroomCount as number | undefined,
        bathroomCount: req.body.bathroomCount as number | undefined,
        isFurnished: req.body.isFurnished as boolean | undefined,
        description: req.body.description as string | undefined,
      },
    );
    handleResponse(res, 201, "Unit created", unit);
  } catch (err) {
    next(err);
  }
};

export const updateUnit = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const unit = await updateUnitService(
      param(req, "id"),
      param(req, "unitId"),
      req.user!.id,
      req.body as never,
    );
    handleResponse(res, 200, "Unit updated", unit);
  } catch (err) {
    next(err);
  }
};

export const deleteUnit = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteUnitService(param(req, "id"), param(req, "unitId"), req.user!.id);
    handleResponse(res, 200, "Unit deleted", null);
  } catch (err) {
    next(err);
  }
};
