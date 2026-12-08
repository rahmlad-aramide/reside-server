import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.ts";
import { validate } from "../middlewares/validate.middleware.ts";
import { createListingAlertSchema, updateListingAlertSchema } from "../validations/listing-alert.validation.ts";
import {
  listListingAlerts,
  listAlertMatches,
  createListingAlert,
  updateListingAlert,
  deleteListingAlert,
} from "../controllers/listing-alert.controller.ts";

const router = Router();

/**
 * @swagger
 * /listing-alerts:
 *   get:
 *     summary: Get own active listing alerts
 *     tags: [Listing Alerts]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Listing alerts
 */
router.get("/", authenticate, listListingAlerts);

/**
 * @swagger
 * /listing-alerts/matches:
 *   get:
 *     summary: Newest properties matching any of the user's active alerts
 *     tags: [Listing Alerts]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Matching properties (max 10, newest first)
 */
router.get("/matches", authenticate, listAlertMatches);

/**
 * @swagger
 * /listing-alerts:
 *   post:
 *     summary: Create a listing alert
 *     tags: [Listing Alerts]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               state: { type: string }
 *               lga: { type: string }
 *               minPrice: { type: integer, description: Kobo }
 *               maxPrice: { type: integer, description: Kobo }
 *               propertyTypes:
 *                 type: array
 *                 items: { type: string }
 *     responses:
 *       201:
 *         description: Alert created
 */
router.post("/", authenticate, validate(createListingAlertSchema), createListingAlert);

/**
 * @swagger
 * /listing-alerts/{id}:
 *   put:
 *     summary: Update a listing alert
 *     tags: [Listing Alerts]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Alert updated
 */
router.put("/:id", authenticate, validate(updateListingAlertSchema), updateListingAlert);

/**
 * @swagger
 * /listing-alerts/{id}:
 *   delete:
 *     summary: Delete a listing alert
 *     tags: [Listing Alerts]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Alert deleted
 */
router.delete("/:id", authenticate, deleteListingAlert);

export default router;
