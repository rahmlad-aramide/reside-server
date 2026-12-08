import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.ts";
import { requireRole } from "../middlewares/role.middleware.ts";
import { UserRole } from "../entities/User.ts";
import {
  listSaleListings,
  getSaleListing,
  getComparableSales,
  getMarketValue,
  getAreaInsights,
  createSaleListing,
  updateSaleListing,
  deleteSaleListing,
  patchSaleListingStatus,
  listSaleListingOffers,
  createSaleListingOffer,
  listMyInspectionBookings,
  listMySaleListings,
  listMyReceivedOffers,
  cancelInspectionBooking,
  moderateSaleListing,
  createInspectionBooking,
  listInspectionBookings,
} from "../controllers/sale-listing.controller.ts";

const router = Router();

/**
 * @swagger
 * /sale-listings:
 *   get:
 *     summary: Browse active sale listings
 *     tags: [Sale Listings]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 20 }
 *     responses:
 *       200:
 *         description: Paginated sale listings
 */
router.get("/", listSaleListings);

/**
 * @swagger
 * /sale-listings/{id}:
 *   get:
 *     summary: Get sale listing detail
 *     tags: [Sale Listings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Sale listing detail
 *       404:
 *         description: Not found
 */
/**
 * @swagger
 * /sale-listings/bookings/mine:
 *   get:
 *     summary: List the current user's inspection bookings
 *     tags: [Sale Listings]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Inspection bookings
 */
router.get("/bookings/mine", authenticate, listMyInspectionBookings);

/**
 * @swagger
 * /sale-listings/mine:
 *   get:
 *     summary: Seller's own sale listings (all statuses) with offer counts and best offer
 *     tags: [Sale Listings]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: The seller's listings
 */
router.get("/mine", authenticate, requireRole(UserRole.LANDLORD), listMySaleListings);

/**
 * @swagger
 * /sale-listings/mine/offers:
 *   get:
 *     summary: All offers received across the seller's listings
 *     tags: [Sale Listings]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Offers with buyer and listing/property
 */
router.get("/mine/offers", authenticate, requireRole(UserRole.LANDLORD), listMyReceivedOffers);

/**
 * @swagger
 * /sale-listings/bookings/{bookingId}/cancel:
 *   patch:
 *     summary: Cancel one of the current user's inspection bookings
 *     tags: [Sale Listings]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: bookingId, required: true, schema: { type: string } }
 *     responses:
 *       200:
 *         description: Booking cancelled
 */
router.patch("/bookings/:bookingId/cancel", authenticate, cancelInspectionBooking);

router.get("/:id", getSaleListing);

/**
 * @swagger
 * /sale-listings/{id}/comparable-sales:
 *   get:
 *     summary: Get comparable sales in the same area
 *     tags: [Sale Listings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Comparable sales records
 */
router.get("/:id/comparable-sales", getComparableSales);

/**
 * @swagger
 * /sale-listings/{id}/market-value:
 *   get:
 *     summary: Estimated market value based on comparable sales
 *     tags: [Sale Listings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Market value estimate
 */
router.get("/:id/market-value", getMarketValue);

/**
 * @swagger
 * /sale-listings/{id}/area-insights:
 *   get:
 *     summary: Area insights for the listing location
 *     tags: [Sale Listings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Area insights
 */
router.get("/:id/area-insights", getAreaInsights);

/**
 * @swagger
 * /sale-listings:
 *   post:
 *     summary: Create a sale listing (Landlord/seller)
 *     tags: [Sale Listings]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [propertyId, askingPrice]
 *             properties:
 *               propertyId: { type: string, format: uuid }
 *               askingPrice: { type: integer, description: Kobo }
 *               negotiable: { type: boolean }
 *               sellerNote: { type: string }
 *     responses:
 *       201:
 *         description: Sale listing created
 */
router.post("/", authenticate, requireRole(UserRole.LANDLORD), createSaleListing);

/**
 * @swagger
 * /sale-listings/{id}:
 *   put:
 *     summary: Update a sale listing
 *     tags: [Sale Listings]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Updated
 */
router.put("/:id", authenticate, requireRole(UserRole.LANDLORD), updateSaleListing);

/**
 * @swagger
 * /sale-listings/{id}:
 *   delete:
 *     summary: Soft-delete a sale listing
 *     tags: [Sale Listings]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Deleted
 */
router.delete("/:id", authenticate, requireRole(UserRole.LANDLORD), deleteSaleListing);

/**
 * @swagger
 * /sale-listings/{id}/status:
 *   patch:
 *     summary: Update sale listing status
 *     tags: [Sale Listings]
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
 *                 type: string
 *                 enum: [draft, active, under_offer, sold, withdrawn]
 *     responses:
 *       200:
 *         description: Status updated
 */
router.patch("/:id/status", authenticate, requireRole(UserRole.LANDLORD), patchSaleListingStatus);

/**
 * @swagger
 * /sale-listings/{id}/offers:
 *   get:
 *     summary: List all offers on a listing (seller view)
 *     tags: [Sale Listings]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Offers list
 */
router.get("/:id/offers", authenticate, requireRole(UserRole.LANDLORD), listSaleListingOffers);

/**
 * @swagger
 * /sale-listings/{id}/offers:
 *   post:
 *     summary: Submit a purchase offer (buyer)
 *     tags: [Sale Listings]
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
 *             required: [offerAmount]
 *             properties:
 *               offerAmount: { type: integer, description: Kobo }
 *               message: { type: string }
 *               expiresAt: { type: string, format: date-time }
 *     responses:
 *       201:
 *         description: Offer submitted
 */
router.post("/:id/offers", authenticate, requireRole(UserRole.TENANT), createSaleListingOffer);

/**
 * @swagger
 * /sale-listings/{id}/inspection-bookings:
 *   post:
 *     summary: Book a property inspection
 *     tags: [Sale Listings]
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
 *             required: [scheduledAt]
 *             properties:
 *               scheduledAt: { type: string, format: date-time }
 *               notes: { type: string }
 *     responses:
 *       201:
 *         description: Inspection booked
 */
router.post("/:id/inspection-bookings", authenticate, createInspectionBooking);

/**
 * @swagger
 * /sale-listings/{id}/inspection-bookings:
 *   get:
 *     summary: List inspection bookings for a sale listing
 *     tags: [Sale Listings]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Inspection bookings
 */
router.get("/:id/inspection-bookings", authenticate, listInspectionBookings);

/**
 * @swagger
 * /sale-listings/{id}/moderate:
 *   patch:
 *     summary: Admin moderation of a sale listing
 *     tags: [Sale Listings]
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
 *                 type: string
 *                 enum: [active, withdrawn]
 *     responses:
 *       200:
 *         description: Listing moderated
 */
router.patch("/:id/moderate", authenticate, requireRole(UserRole.ADMIN), moderateSaleListing);

export default router;
