import Joi from "joi";

const fields = {
  state: Joi.string().max(100),
  lga: Joi.string().max(100),
  minPrice: Joi.number().integer().min(0),
  maxPrice: Joi.number().integer().min(0),
  propertyTypes: Joi.array().items(Joi.string()),
  titleType: Joi.string().max(100),
  channels: Joi.array().items(Joi.string().valid("email", "sms", "push")).unique(),
};

export const createListingAlertSchema = Joi.object(fields);
export const updateListingAlertSchema = Joi.object({ ...fields, isActive: Joi.boolean() });
