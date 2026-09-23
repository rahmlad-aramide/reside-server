import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { AutopayFrequency } from "../entities/Autopay.js";
import { getAutopayService, createAutopayService, updateAutopayService, cancelAutopayService, } from "../services/autopay.service.js";
export const getAutopay = async (req, res, next) => {
    try {
        const data = await getAutopayService(req.user.id);
        handleResponse(res, 200, "Autopay settings fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const createAutopay = async (req, res, next) => {
    try {
        const params = {
            leaseId: req.body.leaseId,
            frequency: req.body.frequency,
            preferredDay: Number(req.body.preferredDay),
            paymentMethodId: req.body.paymentMethodId,
        };
        if (req.body.smsReminders !== undefined)
            params.smsReminders = req.body.smsReminders;
        const data = await createAutopayService(req.user.id, params);
        handleResponse(res, 201, "Autopay created", data);
    }
    catch (err) {
        next(err);
    }
};
export const updateAutopay = async (req, res, next) => {
    try {
        const params = {};
        if (req.body.frequency !== undefined)
            params.frequency = req.body.frequency;
        if (req.body.preferredDay !== undefined)
            params.preferredDay = Number(req.body.preferredDay);
        if (req.body.paymentMethodId !== undefined)
            params.paymentMethodId = req.body.paymentMethodId;
        if (req.body.smsReminders !== undefined)
            params.smsReminders = req.body.smsReminders;
        const data = await updateAutopayService(req.user.id, params);
        handleResponse(res, 200, "Autopay updated", data);
    }
    catch (err) {
        next(err);
    }
};
export const cancelAutopay = async (req, res, next) => {
    try {
        await cancelAutopayService(req.user.id);
        handleResponse(res, 200, "Autopay cancelled", null);
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=autopay.controller.js.map