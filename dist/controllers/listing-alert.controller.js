import {} from "express";
import { handleResponse } from "../utils/response.utils.js";
import { listListingAlertsService, createListingAlertService, updateListingAlertService, deleteListingAlertService, } from "../services/listing-alert.service.js";
const param = (req, key) => req.params[key];
export const listListingAlerts = async (req, res, next) => {
    try {
        const data = await listListingAlertsService(req.user.id);
        handleResponse(res, 200, "Listing alerts fetched", data);
    }
    catch (err) {
        next(err);
    }
};
export const createListingAlert = async (req, res, next) => {
    try {
        const params = {};
        if (req.body.state !== undefined)
            params.state = req.body.state;
        if (req.body.lga !== undefined)
            params.lga = req.body.lga;
        if (req.body.minPrice !== undefined)
            params.minPrice = Number(req.body.minPrice);
        if (req.body.maxPrice !== undefined)
            params.maxPrice = Number(req.body.maxPrice);
        if (req.body.propertyTypes !== undefined)
            params.propertyTypes = req.body.propertyTypes;
        const data = await createListingAlertService(req.user.id, params);
        handleResponse(res, 201, "Listing alert created", data);
    }
    catch (err) {
        next(err);
    }
};
export const updateListingAlert = async (req, res, next) => {
    try {
        const params = {};
        if (req.body.state !== undefined)
            params.state = req.body.state;
        if (req.body.lga !== undefined)
            params.lga = req.body.lga;
        if (req.body.minPrice !== undefined)
            params.minPrice = Number(req.body.minPrice);
        if (req.body.maxPrice !== undefined)
            params.maxPrice = Number(req.body.maxPrice);
        if (req.body.propertyTypes !== undefined)
            params.propertyTypes = req.body.propertyTypes;
        if (req.body.isActive !== undefined)
            params.isActive = req.body.isActive;
        const data = await updateListingAlertService(req.user.id, param(req, "id"), params);
        handleResponse(res, 200, "Listing alert updated", data);
    }
    catch (err) {
        next(err);
    }
};
export const deleteListingAlert = async (req, res, next) => {
    try {
        await deleteListingAlertService(req.user.id, param(req, "id"));
        handleResponse(res, 200, "Listing alert deleted", null);
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=listing-alert.controller.js.map