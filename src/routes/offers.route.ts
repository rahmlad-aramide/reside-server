import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.ts";
import { requireRole } from "../middlewares/role.middleware.ts";
import { UserRole } from "../entities/User.ts";
import {
  listOffers,
  getOffer,
  withdrawOffer,
  acceptOffer,
  rejectOffer,
  counterOffer,
  getEscrow,
  depositEscrow,
  releaseEscrow,
  getEscrowConditions,
  updateEscrowCondition,
  getClosingTracker,
  updateClosingStep,
} from "../controllers/sale-listing.controller.ts";

const router = Router();

/**
 * @swagger
 * /offers:
 *   get:
 *     summary: List own purchase offers (buyer)
 *     tags: [Offers]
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
 *         description: Paginated offers
 */
router.get("/", authenticate, requireRole(UserRole.TENANT), listOffers);

/**
 * @swagger
 * /offers/{id}:
 *   get:
 *     summary: Get offer detail
 *     tags: [Offers]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Offer detail
 *       404:
 *         description: Not found
 */
router.get("/:id", authenticate, getOffer);

/**
 * @swagger
 * /offers/{id}/withdraw:
 *   patch:
 *     summary: Withdraw a pending offer (buyer)
 *     tags: [Offers]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Offer withdrawn
 */
router.patch("/:id/withdraw", authenticate, requireRole(UserRole.TENANT), withdrawOffer);

/**
 * @swagger
 * /offers/{id}/accept:
 *   patch:
 *     summary: Accept an offer (seller). Auto-creates closing tracker steps.
 *     tags: [Offers]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Offer accepted
 */
router.patch("/:id/accept", authenticate, requireRole(UserRole.LANDLORD), acceptOffer);

/**
 * @swagger
 * /offers/{id}/reject:
 *   patch:
 *     summary: Reject an offer (seller)
 *     tags: [Offers]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Offer rejected
 */
router.patch("/:id/reject", authenticate, requireRole(UserRole.LANDLORD), rejectOffer);

/**
 * @swagger
 * /offers/{id}/counter:
 *   patch:
 *     summary: Make a counter offer (seller)
 *     tags: [Offers]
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
 *             required: [counterAmount]
 *             properties:
 *               counterAmount: { type: integer, description: Kobo }
 *     responses:
 *       200:
 *         description: Counter offer made
 */
router.patch("/:id/counter", authenticate, requireRole(UserRole.LANDLORD), counterOffer);

/**
 * @swagger
 * /offers/{id}/escrow:
 *   get:
 *     summary: Get escrow for an accepted offer
 *     tags: [Offers]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Escrow record
 */
router.get("/:id/escrow", authenticate, getEscrow);

/**
 * @swagger
 * /offers/{id}/escrow/deposit:
 *   post:
 *     summary: Record escrow deposit (buyer)
 *     tags: [Offers]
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
 *             required: [amount]
 *             properties:
 *               amount: { type: integer, description: Kobo }
 *     responses:
 *       201:
 *         description: Escrow deposit recorded
 */
router.post("/:id/escrow/deposit", authenticate, requireRole(UserRole.TENANT), depositEscrow);

/**
 * @swagger
 * /offers/{id}/escrow/release:
 *   post:
 *     summary: Release escrow to seller
 *     tags: [Offers]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Escrow released
 */
router.post("/:id/escrow/release", authenticate, requireRole(UserRole.LANDLORD), releaseEscrow);

/**
 * @swagger
 * /offers/{id}/escrow/conditions:
 *   get:
 *     summary: List escrow conditions
 *     tags: [Offers]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Escrow conditions list
 */
router.get("/:id/escrow/conditions", authenticate, getEscrowConditions);

/**
 * @swagger
 * /offers/{id}/escrow/conditions/{conditionId}:
 *   patch:
 *     summary: Mark an escrow condition as met
 *     tags: [Offers]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: path
 *         name: conditionId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [isMet]
 *             properties:
 *               isMet: { type: boolean }
 *     responses:
 *       200:
 *         description: Condition updated
 */
router.patch("/:id/escrow/conditions/:conditionId", authenticate, updateEscrowCondition);

/**
 * @swagger
 * /offers/{id}/closing:
 *   get:
 *     summary: Get closing tracker steps for an accepted offer
 *     tags: [Offers]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Closing steps list
 */
router.get("/:id/closing", authenticate, getClosingTracker);

/**
 * @swagger
 * /offers/{id}/closing/{step}:
 *   patch:
 *     summary: Update a closing step
 *     tags: [Offers]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: path
 *         name: step
 *         required: true
 *         schema:
 *           type: string
 *           enum: [offer_accepted, survey_done, legal_search, payment_confirmed, title_transfer, keys_handed]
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
 *                 enum: [pending, in_progress, completed]
 *               notes: { type: string }
 *     responses:
 *       200:
 *         description: Step updated
 */
router.patch("/:id/closing/:step", authenticate, updateClosingStep);

export default router;
