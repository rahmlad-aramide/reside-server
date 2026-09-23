import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.ts";
import { requireRole } from "../middlewares/role.middleware.ts";
import { validate } from "../middlewares/validate.middleware.ts";
import { UserRole } from "../entities/User.ts";
import { addFavouriteSchema } from "../validations/tenant-ux.validation.ts";
import { listFavourites, addFavourite, removeFavourite } from "../controllers/tenant-ux.controller.ts";

const router = Router();

/**
 * @swagger
 * /favourites:
 *   get:
 *     summary: List saved properties
 *     tags: [Tenant UX]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 20 }
 *     responses:
 *       200:
 *         description: Paginated favourites
 */
router.get("/", authenticate, requireRole(UserRole.TENANT), listFavourites);

/**
 * @swagger
 * /favourites:
 *   post:
 *     summary: Save a property to favourites
 *     tags: [Tenant UX]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [propertyId]
 *             properties:
 *               propertyId: { type: string, format: uuid }
 *     responses:
 *       201:
 *         description: Added to favourites
 *       409:
 *         description: Already in favourites
 */
router.post("/", authenticate, requireRole(UserRole.TENANT), validate(addFavouriteSchema), addFavourite);

/**
 * @swagger
 * /favourites/{propertyId}:
 *   delete:
 *     summary: Remove property from favourites
 *     tags: [Tenant UX]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: propertyId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Removed
 */
router.delete("/:propertyId", authenticate, requireRole(UserRole.TENANT), removeFavourite);

export default router;
