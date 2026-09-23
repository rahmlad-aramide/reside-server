import Joi from "joi";
import { DisputeStatus } from "../entities/Dispute.js";
import { PropertyStatus } from "../entities/Property.js";
export const moderatePropertySchema = Joi.object({
    status: Joi.string()
        .valid(PropertyStatus.PUBLISHED, PropertyStatus.DRAFT, PropertyStatus.ARCHIVED)
        .required(),
    note: Joi.string().max(1000).optional(),
});
export const createDisputeSchema = Joi.object({
    raisedById: Joi.string().uuid().required(),
    propertyId: Joi.string().uuid().required(),
    leaseId: Joi.string().uuid().optional(),
    description: Joi.string().min(10).max(3000).required(),
});
export const patchDisputeStatusSchema = Joi.object({
    status: Joi.string()
        .valid(DisputeStatus.UNDER_REVIEW, DisputeStatus.RESOLVED, DisputeStatus.CLOSED)
        .required(),
});
//# sourceMappingURL=admin.validation.js.map