import Joi from "joi";
export const createApplicationSchema = Joi.object({
    propertyId: Joi.string().uuid().required(),
    unitId: Joi.string().uuid().optional(),
    moveInDate: Joi.date().iso().min("now").required(),
    leaseDurationMonths: Joi.number().integer().valid(6, 12, 24).required(),
    reason: Joi.string().max(1000).optional(),
});
export const updateApplicationSchema = Joi.object({
    moveInDate: Joi.date().iso().optional(),
    leaseDurationMonths: Joi.number().integer().valid(6, 12, 24).optional(),
    reason: Joi.string().max(1000).optional(),
}).min(1);
export const patchApplicationStatusSchema = Joi.object({
    status: Joi.string().valid("under_review", "approved", "rejected").required(),
    rejectionReason: Joi.string().max(1000).when("status", {
        is: "rejected",
        then: Joi.optional(),
    }),
});
export const addDocumentSchema = Joi.object({
    type: Joi.string()
        .valid("gov_id", "income_proof", "headshot", "employer_info", "consent")
        .required(),
    url: Joi.string().uri().required(),
    key: Joi.string().required(),
});
export const signLeaseSchema = Joi.object({
    signedName: Joi.string().min(2).max(100).required(),
});
export const renewalRequestSchema = Joi.object({
    durationMonths: Joi.number().integer().valid(6, 12).required(),
});
export const patchRenewalSchema = Joi.object({
    status: Joi.string().valid("approved", "rejected").required(),
});
export const patchLeaseStatusSchema = Joi.object({
    status: Joi.string().valid("active", "expired", "terminated", "renewed").required(),
});
//# sourceMappingURL=application.validation.js.map