import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { UserRole } from "../entities/User.js";
import { PaymentType } from "../entities/Payment.js";
import { initiatePaymentService, verifyPaymentService, listPaymentsService, getPaymentService, } from "../services/payment.service.js";
const param = (req, key) => req.params[key];
export const initiatePayment = async (req, res, next) => {
    try {
        const result = await initiatePaymentService(req.user.id, {
            leaseId: req.body.leaseId,
            type: req.body.type,
            amount: req.body.amount,
            idempotencyKey: req.body.idempotencyKey,
            callbackUrl: req.body.callbackUrl,
        });
        handleResponse(res, 201, "Payment initiated", result);
    }
    catch (err) {
        next(err);
    }
};
export const verifyPayment = async (req, res, next) => {
    try {
        const payment = await verifyPaymentService(req.user.id, req.body.reference);
        handleResponse(res, 200, "Payment verified", payment);
    }
    catch (err) {
        next(err);
    }
};
export const listPayments = async (req, res, next) => {
    try {
        const page = Number(req.query["page"] ?? 1);
        const limit = Number(req.query["limit"] ?? 20);
        const { data, total } = await listPaymentsService(req.user.id, req.user.role, page, limit);
        handleResponse(res, 200, "Payments fetched", data, { page, limit, total });
    }
    catch (err) {
        next(err);
    }
};
export const getPayment = async (req, res, next) => {
    try {
        const payment = await getPaymentService(param(req, "id"), req.user.id, req.user.role);
        handleResponse(res, 200, "Payment fetched", payment);
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=payment.controller.js.map