import Joi from "joi";
import { PaymentType } from "../entities/Payment.js";
export const initiatePaymentSchema = Joi.object({
    leaseId: Joi.string().uuid().optional(),
    type: Joi.string()
        .valid(...Object.values(PaymentType))
        .required(),
    amount: Joi.number().integer().min(100).required(), // kobo
    idempotencyKey: Joi.string().max(64).required(),
    callbackUrl: Joi.string().uri().optional(),
});
export const verifyPaymentSchema = Joi.object({
    reference: Joi.string().required(),
});
export const addBankAccountSchema = Joi.object({
    accountNumber: Joi.string()
        .pattern(/^\d{10}$/)
        .required(),
    bankCode: Joi.string().required(),
});
export const addPaymentMethodSchema = Joi.object({
    paystackToken: Joi.string().required(),
    last4: Joi.string().length(4).required(),
    bankName: Joi.string().optional(),
});
export const depositSchema = Joi.object({
    amount: Joi.number().integer().min(10000).required(), // min 100 NGN
    idempotencyKey: Joi.string().max(64).required(),
    callbackUrl: Joi.string().uri().optional(),
});
export const withdrawSchema = Joi.object({
    amount: Joi.number().integer().min(10000).required(),
    bankAccountId: Joi.string().uuid().required(),
});
export const walletSettingsSchema = Joi.object({
    autoSaveForRent: Joi.boolean().optional(),
    interestInvestment: Joi.boolean().optional(),
    lowBalanceAlertThreshold: Joi.number().integer().min(0).optional(),
    receiptPreference: Joi.string().valid("email", "sms", "both", "none").optional(),
});
//# sourceMappingURL=payment.validation.js.map