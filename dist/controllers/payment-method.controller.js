import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { listPaymentMethodsService, addPaymentMethodService, deletePaymentMethodService, setDefaultPaymentMethodService, } from "../services/payment-method.service.js";
const param = (req, key) => req.params[key];
export const listPaymentMethods = async (req, res, next) => {
    try {
        const methods = await listPaymentMethodsService(req.user.id);
        handleResponse(res, 200, "Payment methods fetched", methods);
    }
    catch (err) {
        next(err);
    }
};
export const addPaymentMethod = async (req, res, next) => {
    try {
        const method = await addPaymentMethodService(req.user.id, {
            paystackToken: req.body.paystackToken,
            last4: req.body.last4,
            bankName: req.body.bankName,
        });
        handleResponse(res, 201, "Payment method added", method);
    }
    catch (err) {
        next(err);
    }
};
export const deletePaymentMethod = async (req, res, next) => {
    try {
        await deletePaymentMethodService(param(req, "id"), req.user.id);
        handleResponse(res, 200, "Payment method removed", null);
    }
    catch (err) {
        next(err);
    }
};
export const setDefaultPaymentMethod = async (req, res, next) => {
    try {
        const method = await setDefaultPaymentMethodService(param(req, "id"), req.user.id);
        handleResponse(res, 200, "Default payment method updated", method);
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=payment-method.controller.js.map