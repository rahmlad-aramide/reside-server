import Joi from "joi";
export const createPropertySchema = Joi.object({
    title: Joi.string().min(5).max(200).required(),
    description: Joi.string().max(2000).optional(),
    type: Joi.string()
        .valid("apartment", "duplex", "bungalow", "studio", "commercial", "land", "storey_building", "terrace", "semi_detached", "detached", "penthouse")
        .required(),
    purpose: Joi.string().valid("rent", "sale", "both").default("rent"),
    address: Joi.string().max(300).required(),
    lga: Joi.string().max(100).optional(),
    state: Joi.string().max(100).required(),
    latitude: Joi.number().min(-90).max(90).optional(),
    longitude: Joi.number().min(-180).max(180).optional(),
    nearestLandmark: Joi.string().max(200).optional(),
    totalUnits: Joi.number().integer().min(1).default(1),
    basePrice: Joi.number().integer().min(0).required(),
    agreementFeePercent: Joi.number().min(0).max(100).default(10),
    cautionFeePercent: Joi.number().min(0).max(100).default(5),
    amenities: Joi.array().items(Joi.string()).optional(),
    walkScore: Joi.number().integer().min(0).max(100).optional(),
    transitScore: Joi.number().integer().min(0).max(100).optional(),
    availableFrom: Joi.date().iso().optional(),
    totalAreaSqm: Joi.number().integer().min(0).optional(),
});
export const updatePropertySchema = Joi.object({
    title: Joi.string().min(5).max(200).optional(),
    description: Joi.string().max(2000).optional(),
    type: Joi.string()
        .valid("apartment", "duplex", "bungalow", "studio", "commercial", "land", "storey_building", "terrace", "semi_detached", "detached", "penthouse")
        .optional(),
    address: Joi.string().max(300).optional(),
    lga: Joi.string().max(100).optional(),
    state: Joi.string().max(100).optional(),
    latitude: Joi.number().min(-90).max(90).optional(),
    longitude: Joi.number().min(-180).max(180).optional(),
    nearestLandmark: Joi.string().max(200).optional(),
    basePrice: Joi.number().integer().min(0).optional(),
    agreementFeePercent: Joi.number().min(0).max(100).optional(),
    cautionFeePercent: Joi.number().min(0).max(100).optional(),
    amenities: Joi.array().items(Joi.string()).optional(),
    walkScore: Joi.number().integer().min(0).max(100).optional(),
    transitScore: Joi.number().integer().min(0).max(100).optional(),
    availableFrom: Joi.date().iso().optional(),
    totalAreaSqm: Joi.number().integer().min(0).optional(),
}).min(1);
export const patchStatusSchema = Joi.object({
    status: Joi.string()
        .valid("draft", "pending_review", "published", "rented", "for_sale", "sold", "archived")
        .required(),
});
export const listPropertiesSchema = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(20),
    type: Joi.string()
        .valid("apartment", "duplex", "bungalow", "studio", "commercial", "land", "storey_building", "terrace", "semi_detached", "detached", "penthouse")
        .optional(),
    purpose: Joi.string().valid("rent", "sale", "both").optional(),
    state: Joi.string().optional(),
    lga: Joi.string().optional(),
    minPrice: Joi.number().integer().min(0).optional(),
    maxPrice: Joi.number().integer().min(0).optional(),
    amenities: Joi.alternatives().try(Joi.array().items(Joi.string()), Joi.string()).optional(),
    sort: Joi.string().valid("createdAt", "basePrice", "availableFrom").default("createdAt"),
    order: Joi.string().valid("asc", "desc").default("desc"),
});
export const createUnitSchema = Joi.object({
    unitName: Joi.string().max(100).required(),
    floor: Joi.number().integer().optional(),
    type: Joi.string()
        .valid("mini_flat", "studio", "1_bed", "2_bed", "3_bed", "4_bed", "5_bed_plus", "duplex", "penthouse", "commercial")
        .required(),
    rentAmount: Joi.number().integer().min(0).required(),
    bedroomCount: Joi.number().integer().min(0).default(0),
    bathroomCount: Joi.number().integer().min(0).default(0),
    isFurnished: Joi.boolean().default(false),
    description: Joi.string().max(1000).optional(),
});
export const updateUnitSchema = Joi.object({
    unitName: Joi.string().max(100).optional(),
    floor: Joi.number().integer().optional(),
    type: Joi.string()
        .valid("mini_flat", "studio", "1_bed", "2_bed", "3_bed", "4_bed", "5_bed_plus", "duplex", "penthouse", "commercial")
        .optional(),
    rentAmount: Joi.number().integer().min(0).optional(),
    status: Joi.string().valid("available", "occupied", "maintenance", "reserved").optional(),
    bedroomCount: Joi.number().integer().min(0).optional(),
    bathroomCount: Joi.number().integer().min(0).optional(),
    isFurnished: Joi.boolean().optional(),
    description: Joi.string().max(1000).optional(),
}).min(1);
export const attachPhotosSchema = Joi.object({
    photos: Joi.array()
        .items(Joi.object({
        url: Joi.string().uri().required(),
        key: Joi.string().required(),
        caption: Joi.string().max(200).optional(),
        order: Joi.number().integer().min(0).optional(),
    }))
        .min(1)
        .required(),
});
export const attachFloorPlanSchema = Joi.object({
    url: Joi.string().uri().required(),
    key: Joi.string().required(),
    type: Joi.string().valid("2d", "3d").default("2d"),
});
//# sourceMappingURL=property.validation.js.map