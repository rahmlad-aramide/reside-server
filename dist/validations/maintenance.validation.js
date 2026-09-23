import Joi from "joi";
import { MaintenanceCategory, MaintenanceStatus } from "../entities/MaintenanceRequest.js";
export const createMaintenanceSchema = Joi.object({
    propertyId: Joi.string().uuid().required(),
    category: Joi.string()
        .valid(...Object.values(MaintenanceCategory))
        .required(),
    description: Joi.string().min(10).max(2000).required(),
    photoUrls: Joi.array().items(Joi.string().uri()).max(5).optional(),
});
export const patchMaintenanceStatusSchema = Joi.object({
    status: Joi.string()
        .valid(MaintenanceStatus.ACKNOWLEDGED, MaintenanceStatus.IN_PROGRESS, MaintenanceStatus.RESOLVED, MaintenanceStatus.CLOSED)
        .required(),
});
//# sourceMappingURL=maintenance.validation.js.map