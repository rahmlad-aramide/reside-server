import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.ts";
import { requireRole } from "../middlewares/role.middleware.ts";
import { validate } from "../middlewares/validate.middleware.ts";
import { UserRole } from "../entities/User.ts";
import {
  listProperties,
  listFeatured,
  listNew,
  listMine,
  getProperty,
  createProperty,
  updateProperty,
  deleteProperty,
  patchStatus,
  featureProperty,
  getPriceHistory,
  attachPhotos,
  listPhotos,
  listFloorPlans,
  deletePhoto,
  attachFloorPlan,
  deleteFloorPlan,
  listUnits,
  getUnit,
  createUnit,
  updateUnit,
  deleteUnit,
} from "../controllers/property.controller.ts";
import { getPropertyApplicationsController } from "../controllers/application.controller.ts";
import {
  listReviews,
  createReview,
  updateReview,
  deleteReview,
  getWaitlistEntry,
  joinWaitlist,
  leaveWaitlist,
  listPropertyWaitlist,
} from "../controllers/tenant-ux.controller.ts";
import { listMaintenance } from "../controllers/maintenance.controller.ts";
import {
  listPropertiesSchema,
  createPropertySchema,
  updatePropertySchema,
  patchStatusSchema,
  attachPhotosSchema,
  attachFloorPlanSchema,
  createUnitSchema,
  updateUnitSchema,
} from "../validations/property.validation.ts";
import { createReviewSchema, updateReviewSchema } from "../validations/tenant-ux.validation.ts";

const router = Router();

/**
 * @swagger
 * /properties:
 *   get:
 *     summary: Search and list published properties
 *     tags: [Properties]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 20 }
 *       - in: query
 *         name: type
 *         schema: { $ref: '#/components/schemas/PropertyType' }
 *       - in: query
 *         name: purpose
 *         schema: { $ref: '#/components/schemas/PropertyPurpose' }
 *       - in: query
 *         name: state
 *         schema: { type: string, example: Lagos }
 *       - in: query
 *         name: lga
 *         schema: { type: string, example: Ikeja }
 *       - in: query
 *         name: minPrice
 *         schema: { type: integer, description: Minimum base price in kobo }
 *       - in: query
 *         name: maxPrice
 *         schema: { type: integer, description: Maximum base price in kobo }
 *       - in: query
 *         name: amenities
 *         schema: { type: array, items: { type: string } }
 *         explode: true
 *       - in: query
 *         name: sort
 *         schema: { type: string, enum: [createdAt, basePrice, availableFrom], default: createdAt }
 *       - in: query
 *         name: order
 *         schema: { type: string, enum: [asc, desc], default: desc }
 *     responses:
 *       200:
 *         description: Paginated property list
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/PaginatedResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Property'
 */
router.get("/", validate(listPropertiesSchema, "query"), listProperties);

/**
 * @swagger
 * /properties/featured:
 *   get:
 *     summary: Get featured properties
 *     tags: [Properties]
 *     responses:
 *       200:
 *         description: Featured listings
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Property'
 */
router.get("/featured", listFeatured);

/**
 * @swagger
 * /properties/new:
 *   get:
 *     summary: Get newest listings
 *     tags: [Properties]
 *     responses:
 *       200:
 *         description: Newest listings
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Property'
 */
router.get("/new", listNew);

/**
 * @swagger
 * /properties/mine:
 *   get:
 *     summary: Get the landlord's own properties
 *     tags: [Properties]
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
 *         description: Landlord's property list
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/PaginatedResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Property'
 *       403:
 *         description: Landlords only
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/mine", authenticate, requireRole(UserRole.LANDLORD), listMine);

/**
 * @swagger
 * /properties:
 *   post:
 *     summary: Create a property listing (starts as draft)
 *     tags: [Properties]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, type, address, state, basePrice]
 *             properties:
 *               title:
 *                 type: string
 *                 minLength: 5
 *                 maxLength: 200
 *                 example: 3-Bedroom Flat in Lekki Phase 1
 *               description:
 *                 type: string
 *                 maxLength: 2000
 *               type:
 *                 $ref: '#/components/schemas/PropertyType'
 *               purpose:
 *                 $ref: '#/components/schemas/PropertyPurpose'
 *               address:
 *                 type: string
 *                 example: 12 Admiralty Way, Lekki Phase 1
 *               lga:
 *                 type: string
 *                 example: Eti-Osa
 *               state:
 *                 type: string
 *                 example: Lagos
 *               latitude:
 *                 type: number
 *                 example: 6.4281
 *               longitude:
 *                 type: number
 *                 example: 3.4219
 *               nearestLandmark:
 *                 type: string
 *               totalUnits:
 *                 type: integer
 *                 minimum: 1
 *                 default: 1
 *               basePrice:
 *                 type: integer
 *                 description: Monthly rent or asking price in kobo
 *                 example: 120000000
 *               agreementFeePercent:
 *                 type: number
 *                 default: 10
 *               cautionFeePercent:
 *                 type: number
 *                 default: 5
 *               amenities:
 *                 type: array
 *                 items: { type: string }
 *                 example: [parking, gym, swimming_pool]
 *               availableFrom:
 *                 type: string
 *                 format: date
 *               totalAreaSqm:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Property created (status draft)
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Property'
 *       403:
 *         description: Landlords only
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       422:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ValidationErrorResponse'
 */
router.post("/", authenticate, requireRole(UserRole.LANDLORD), validate(createPropertySchema), createProperty);

/**
 * @swagger
 * /properties/{id}:
 *   get:
 *     summary: Get a single property
 *     description: >
 *       Returns full property detail. Draft/pending_review/archived properties return 404
 *       unless the requester is the owner or an admin.
 *     tags: [Properties]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Property detail
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Property'
 *       404:
 *         description: Not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/:id", getProperty);

/**
 * @swagger
 * /properties/{id}:
 *   put:
 *     summary: Update a property listing
 *     description: Landlord can update their own; admin can update any. Changing basePrice auto-records a price history entry.
 *     tags: [Properties]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title: { type: string }
 *               description: { type: string }
 *               type: { $ref: '#/components/schemas/PropertyType' }
 *               address: { type: string }
 *               basePrice: { type: integer, description: In kobo }
 *               amenities: { type: array, items: { type: string } }
 *     responses:
 *       200:
 *         description: Property updated
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Property'
 *       403:
 *         description: Forbidden
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.put("/:id", authenticate, validate(updatePropertySchema), updateProperty);

/**
 * @swagger
 * /properties/{id}:
 *   delete:
 *     summary: Soft-delete a property listing
 *     tags: [Properties]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Property deleted
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       403:
 *         description: Forbidden
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.delete("/:id", authenticate, deleteProperty);

/**
 * @swagger
 * /properties/{id}/status:
 *   patch:
 *     summary: Transition property status
 *     description: |
 *       **Landlord allowed transitions:**
 *       - draft → pending_review
 *       - pending_review → draft (withdraw from review)
 *       - published → archived
 *       - rented → published (re-list)
 *
 *       **Admin allowed transitions:** pending_review → published/draft, published → archived/for_sale, for_sale → sold/archived, etc.
 *     tags: [Properties]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status]
 *             properties:
 *               status:
 *                 $ref: '#/components/schemas/PropertyStatus'
 *     responses:
 *       200:
 *         description: Status updated
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Property'
 *       400:
 *         description: Invalid transition
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.patch("/:id/status", authenticate, validate(patchStatusSchema), patchStatus);

/**
 * @swagger
 * /properties/{id}/feature:
 *   post:
 *     summary: Admin — toggle featured status on a property
 *     tags: [Properties]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Feature toggled
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Property'
 *       403:
 *         description: Admin only
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/:id/feature", authenticate, requireRole(UserRole.ADMIN), featureProperty);

/**
 * @swagger
 * /properties/{id}/availability:
 *   get:
 *     summary: Get property availability date and unit count
 *     tags: [Properties]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Availability info
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         availableFrom: { type: string, format: date, nullable: true }
 *                         availableUnits: { type: integer }
 *                         totalUnits: { type: integer }
 *       404:
 *         description: Property not found
 */
router.get("/:id/availability", async (req, res, next) => {
  try {
    const { AppDataSource } = await import("../data-source.ts");
    const { Property } = await import("../entities/Property.ts");
    const property = await AppDataSource.getRepository(Property).findOne({
      where: { id: req.params["id"] as string },
      select: { id: true, availableFrom: true, availableUnits: true, totalUnits: true, status: true },
    });
    if (!property) {
      res.status(404).json({ status: 404, message: "Property not found", data: null });
      return;
    }
    res.json({
      status: 200,
      message: "Availability fetched",
      data: {
        availableFrom: property.availableFrom ?? null,
        availableUnits: property.availableUnits,
        totalUnits: property.totalUnits,
        status: property.status,
      },
    });
  } catch (err) { next(err); }
});

/**
 * @swagger
 * /properties/{id}/price-history:
 *   get:
 *     summary: Get price change history for a property
 *     tags: [Properties]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Price history entries (newest first)
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/PriceHistory'
 */
router.get("/:id/price-history", authenticate, getPriceHistory);

router.get("/:id/reviews", listReviews);
router.post("/:id/reviews", authenticate, requireRole(UserRole.TENANT), validate(createReviewSchema), createReview);
router.put("/:id/reviews/:reviewId", authenticate, requireRole(UserRole.TENANT), validate(updateReviewSchema), updateReview);
router.delete("/:id/reviews/:reviewId", authenticate, deleteReview);

/**
 * @swagger
 * /properties/{id}/photos:
 *   get:
 *     summary: List photos for a property
 *     tags: [Properties]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Photos ordered by order field
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/PropertyPhoto'
 */
router.get("/:id/photos", listPhotos);

/**
 * @swagger
 * /properties/{id}/floor-plans:
 *   get:
 *     summary: List floor plans for a property
 *     tags: [Properties]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Floor plans
 */
router.get("/:id/floor-plans", listFloorPlans);

/**
 * @swagger
 * /properties/{id}/photos:
 *   post:
 *     summary: Attach uploaded photo URLs to a property
 *     description: Upload files first via POST /media/upload, then submit the returned urls and keys here.
 *     tags: [Properties]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [photos]
 *             properties:
 *               photos:
 *                 type: array
 *                 minItems: 1
 *                 items:
 *                   type: object
 *                   required: [url, key]
 *                   properties:
 *                     url: { type: string, format: uri }
 *                     key: { type: string }
 *                     caption: { type: string, maxLength: 200 }
 *                     order: { type: integer, minimum: 0 }
 *     responses:
 *       200:
 *         description: Photos attached
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/PropertyPhoto'
 *       403:
 *         description: Landlords / admins only
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/:id/photos", authenticate, validate(attachPhotosSchema), attachPhotos);

/**
 * @swagger
 * /properties/{id}/photos/{photoId}:
 *   delete:
 *     summary: Delete a photo from a property
 *     tags: [Properties]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: path
 *         name: photoId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Photo deleted
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       403:
 *         description: Forbidden
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.delete("/:id/photos/:photoId", authenticate, deletePhoto);

/**
 * @swagger
 * /properties/{id}/floor-plans:
 *   post:
 *     summary: Attach a floor plan to a property
 *     description: Upload the file first via POST /media/upload, then pass url and key here.
 *     tags: [Properties]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [url, key]
 *             properties:
 *               url: { type: string, format: uri }
 *               key: { type: string }
 *               type:
 *                 type: string
 *                 enum: [2d, 3d]
 *                 default: 2d
 *     responses:
 *       200:
 *         description: Floor plan attached
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/FloorPlan'
 *       403:
 *         description: Forbidden
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/:id/floor-plans", authenticate, requireRole(UserRole.LANDLORD), validate(attachFloorPlanSchema), attachFloorPlan);

/**
 * @swagger
 * /properties/{id}/floor-plans/{planId}:
 *   delete:
 *     summary: Delete a floor plan
 *     tags: [Properties]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: path
 *         name: planId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Floor plan deleted
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 */
router.delete("/:id/floor-plans/:planId", authenticate, deleteFloorPlan);

router.get("/:id/waitlist", authenticate, requireRole(UserRole.TENANT), getWaitlistEntry);
router.post("/:id/waitlist", authenticate, requireRole(UserRole.TENANT), joinWaitlist);
router.delete("/:id/waitlist", authenticate, requireRole(UserRole.TENANT), leaveWaitlist);
router.get("/:id/waitlist/all", authenticate, listPropertyWaitlist);

router.get("/:id/applications", authenticate, getPropertyApplicationsController);
router.get("/:id/maintenance", authenticate, listMaintenance);

// ── Property units ────────────────────────────────────────────────────────────

/**
 * @swagger
 * /properties/{id}/units:
 *   get:
 *     summary: List all units for a property
 *     tags: [Properties]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Unit list
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/PropertyUnit'
 */
router.get("/:id/units", listUnits);

/**
 * @swagger
 * /properties/{id}/units:
 *   post:
 *     summary: Add a unit to a property
 *     tags: [Properties]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [unitName, type, rentAmount]
 *             properties:
 *               unitName:
 *                 type: string
 *                 example: Unit A
 *               floor:
 *                 type: integer
 *               type:
 *                 $ref: '#/components/schemas/UnitType'
 *               rentAmount:
 *                 type: integer
 *                 description: In kobo
 *                 example: 60000000
 *               bedroomCount:
 *                 type: integer
 *                 default: 0
 *               bathroomCount:
 *                 type: integer
 *                 default: 0
 *               isFurnished:
 *                 type: boolean
 *                 default: false
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Unit created
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/PropertyUnit'
 *       403:
 *         description: Landlords only
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/:id/units", authenticate, requireRole(UserRole.LANDLORD), validate(createUnitSchema), createUnit);

/**
 * @swagger
 * /properties/{id}/units/{unitId}:
 *   get:
 *     summary: Get a single unit
 *     tags: [Properties]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: path
 *         name: unitId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Unit detail
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/PropertyUnit'
 *       404:
 *         description: Not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/:id/units/:unitId", getUnit);

/**
 * @swagger
 * /properties/{id}/units/{unitId}:
 *   patch:
 *     summary: Update a unit
 *     tags: [Properties]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: path
 *         name: unitId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               unitName: { type: string }
 *               rentAmount: { type: integer, description: In kobo }
 *               status:
 *                 $ref: '#/components/schemas/UnitStatus'
 *               bedroomCount: { type: integer }
 *               bathroomCount: { type: integer }
 *               isFurnished: { type: boolean }
 *     responses:
 *       200:
 *         description: Unit updated
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/PropertyUnit'
 */
router.patch("/:id/units/:unitId", authenticate, requireRole(UserRole.LANDLORD), validate(updateUnitSchema), updateUnit);

/**
 * @swagger
 * /properties/{id}/units/{unitId}:
 *   delete:
 *     summary: Delete a unit
 *     tags: [Properties]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: path
 *         name: unitId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Unit deleted
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 */
router.delete("/:id/units/:unitId", authenticate, requireRole(UserRole.LANDLORD), deleteUnit);

export default router;
