import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.ts";
import { requireRole } from "../middlewares/role.middleware.ts";
import { validate } from "../middlewares/validate.middleware.ts";
import { UserRole } from "../entities/User.ts";
import {
  startKyc,
  getKycStatus,
  getKycById,
  updatePersonalInfo,
  updateBusinessInfo,
  updatePropertyDetails,
  addDocument,
  submitKyc,
  adminListPendingKyc,
  adminReviewKyc,
} from "../controllers/kyc.controller.ts";
import {
  startKycSchema,
  updatePersonalInfoSchema,
  updateBusinessInfoSchema,
  updatePropertyDetailsSchema,
  addDocumentSchema,
  adminReviewSchema,
} from "../validations/kyc.validation.ts";

const router = Router();

/**
 * @swagger
 * /kyc:
 *   post:
 *     summary: Start or retrieve a KYC application for a given role
 *     description: Idempotent — if an application for this user + role already exists, it is returned rather than creating a duplicate.
 *     tags: [KYC]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [role]
 *             properties:
 *               role:
 *                 type: string
 *                 enum: [landlord, agent, tenant]
 *     responses:
 *       200:
 *         description: KYC application (new or existing)
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/KycApplication'
 *       401:
 *         description: Not authenticated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/", authenticate, validate(startKycSchema), startKyc);

/**
 * @swagger
 * /kyc/status:
 *   get:
 *     summary: Get all KYC applications for the authenticated user
 *     tags: [KYC]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: List of KYC applications (one per role the user has applied for)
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
 *                         $ref: '#/components/schemas/KycApplication'
 */
router.get("/status", authenticate, getKycStatus);

/**
 * @swagger
 * /kyc/personal-info:
 *   put:
 *     summary: Save NIN for the KYC application
 *     tags: [KYC]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nin, role]
 *             properties:
 *               role:
 *                 type: string
 *                 enum: [landlord, agent, tenant]
 *               nin:
 *                 type: string
 *                 minLength: 11
 *                 maxLength: 11
 *                 example: "12345678901"
 *     responses:
 *       200:
 *         description: Personal info saved
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/KycApplication'
 *       400:
 *         description: Application is already approved
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.put("/personal-info", authenticate, validate(updatePersonalInfoSchema), updatePersonalInfo);

/**
 * @swagger
 * /kyc/business-info:
 *   put:
 *     summary: Save company / business info (agents only)
 *     tags: [KYC]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [companyName, cacNumber, officeAddress]
 *             properties:
 *               companyName:
 *                 type: string
 *                 maxLength: 200
 *                 example: Okafor Properties Ltd
 *               cacNumber:
 *                 type: string
 *                 maxLength: 20
 *                 example: RC1234567
 *               officeAddress:
 *                 type: string
 *                 maxLength: 500
 *                 example: 12 Marina Street, Lagos Island
 *               numberOfProperties:
 *                 type: integer
 *                 minimum: 0
 *     responses:
 *       200:
 *         description: Business info saved
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/KycApplication'
 *       403:
 *         description: Agents only
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.put(
  "/business-info",
  authenticate,
  requireRole(UserRole.AGENT),
  validate(updateBusinessInfoSchema),
  updateBusinessInfo,
);

/**
 * @swagger
 * /kyc/property-details:
 *   put:
 *     summary: Save property ownership details (landlords / sellers)
 *     tags: [KYC]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [role, propertyDetails]
 *             properties:
 *               role:
 *                 type: string
 *                 enum: [landlord]
 *               propertyDetails:
 *                 type: array
 *                 minItems: 1
 *                 items:
 *                   type: object
 *                   required: [title, address, type]
 *                   properties:
 *                     title:
 *                       type: string
 *                     address:
 *                       type: string
 *                     type:
 *                       type: string
 *                     estimatedValue:
 *                       type: integer
 *                       description: In kobo
 *     responses:
 *       200:
 *         description: Property details saved
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/KycApplication'
 */
router.put("/property-details", authenticate, validate(updatePropertyDetailsSchema), updatePropertyDetails);

/**
 * @swagger
 * /kyc/documents:
 *   post:
 *     summary: Attach an uploaded document to the KYC application
 *     description: Upload the file first via POST /media/upload, then pass the returned URL + key here. Re-submitting the same document type replaces the previous one.
 *     tags: [KYC]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [role, type, url, key]
 *             properties:
 *               role:
 *                 type: string
 *                 enum: [landlord, agent, tenant]
 *               type:
 *                 type: string
 *                 enum: [government_id, proof_of_address, cac_certificate, property_title, utility_bill, passport_photo]
 *               url:
 *                 type: string
 *                 format: uri
 *               key:
 *                 type: string
 *                 description: Storage key returned by /media/upload
 *     responses:
 *       200:
 *         description: Document attached
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/KycApplication'
 */
router.post("/documents", authenticate, validate(addDocumentSchema), addDocument);

/**
 * @swagger
 * /kyc/submit:
 *   post:
 *     summary: Submit the KYC application for admin review
 *     description: Moves status from `draft` (or `info_requested`) → `submitted`. Cannot resubmit an already-submitted or approved application.
 *     tags: [KYC]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [role]
 *             properties:
 *               role:
 *                 type: string
 *                 enum: [landlord, agent, tenant]
 *     responses:
 *       200:
 *         description: Application submitted
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/KycApplication'
 *       400:
 *         description: Application is already submitted or approved
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/submit", authenticate, submitKyc);

/**
 * @swagger
 * /kyc/{id}:
 *   get:
 *     summary: Get a single KYC application by ID
 *     description: Users can only fetch their own applications. Admins can fetch any.
 *     tags: [KYC]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: KYC application
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/KycApplication'
 *       404:
 *         description: Not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/:id", authenticate, getKycById);

/**
 * @swagger
 * /kyc:
 *   get:
 *     summary: Admin — list all pending KYC applications
 *     tags: [KYC]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *     responses:
 *       200:
 *         description: Paginated list of submitted applications awaiting review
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
 *                         $ref: '#/components/schemas/KycApplication'
 *       403:
 *         description: Admin only
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/", authenticate, requireRole(UserRole.ADMIN), adminListPendingKyc);

/**
 * @swagger
 * /kyc/{id}/review:
 *   patch:
 *     summary: Admin — approve, reject, or request more info on a KYC application
 *     tags: [KYC]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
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
 *                 enum: [approved, rejected, info_requested]
 *               rejectionReason:
 *                 type: string
 *                 maxLength: 1000
 *                 description: Required when status is `rejected` or `info_requested`
 *               adminNote:
 *                 type: string
 *                 maxLength: 1000
 *     responses:
 *       200:
 *         description: Application reviewed
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/KycApplication'
 *       403:
 *         description: Admin only
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Application not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.patch("/:id/review", authenticate, requireRole(UserRole.ADMIN), validate(adminReviewSchema), adminReviewKyc);

export default router;
