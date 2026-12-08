import Joi from "joi";

export const startKycSchema = Joi.object({
  role: Joi.string().valid("landlord", "agent", "tenant").required(),
});

export const updatePersonalInfoSchema = Joi.object({
  role: Joi.string().valid("landlord", "agent", "tenant").required(),
  nin: Joi.string().length(11).required(),
});

export const updateBusinessInfoSchema = Joi.object({
  companyName: Joi.string().max(200).required(),
  cacNumber: Joi.string().max(20).required(),
  officeAddress: Joi.string().max(500).required(),
  numberOfProperties: Joi.number().integer().min(0),
});

export const updatePropertyDetailsSchema = Joi.object({
  role: Joi.string().valid("landlord", "agent", "tenant").required(),
  propertyDetails: Joi.array()
    .items(
      Joi.object({
        title: Joi.string().required(),
        address: Joi.string().required(),
        type: Joi.string().required(),
        estimatedValue: Joi.number().integer().min(0),
      }),
    )
    .min(1)
    .required(),
});

export const addDocumentSchema = Joi.object({
  role: Joi.string().valid("landlord", "agent", "tenant").required(),
  type: Joi.string()
    .valid(
      "government_id",
      "proof_of_address",
      "cac_certificate",
      "property_title",
      "utility_bill",
      "passport_photo",
      "proof_of_income",
    )
    .required(),
  url: Joi.string().uri().required(),
  key: Joi.string().required(),
});

export const adminReviewSchema = Joi.object({
  status: Joi.string().valid("approved", "rejected", "info_requested").required(),
  rejectionReason: Joi.string().max(1000).when("status", {
    is: Joi.valid("rejected", "info_requested"),
    then: Joi.required(),
    otherwise: Joi.optional(),
  }),
  adminNote: Joi.string().max(1000).optional(),
});
