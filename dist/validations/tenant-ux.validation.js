import Joi from "joi";
export const addFavouriteSchema = Joi.object({
    propertyId: Joi.string().uuid().required(),
});
export const joinWaitlistSchema = Joi.object({
    propertyId: Joi.string().uuid().required(),
});
export const createPriceAlertSchema = Joi.object({
    propertyId: Joi.string().uuid().required(),
    targetPrice: Joi.number().integer().min(0).optional(),
});
export const createReviewSchema = Joi.object({
    rating: Joi.number().integer().min(1).max(5).required(),
    content: Joi.string().min(10).max(2000).optional(),
});
export const updateReviewSchema = Joi.object({
    rating: Joi.number().integer().min(1).max(5).optional(),
    content: Joi.string().min(10).max(2000).optional(),
});
export const createServiceRequestSchema = Joi.object({
    type: Joi.string()
        .valid("key_replacement", "plumber", "electrician", "carpenter", "other")
        .required(),
    description: Joi.string().min(5).max(1000).required(),
});
//# sourceMappingURL=tenant-ux.validation.js.map