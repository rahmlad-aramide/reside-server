import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.ts";
import { requireRole } from "../middlewares/role.middleware.ts";
import { validate } from "../middlewares/validate.middleware.ts";
import { UserRole } from "../entities/User.ts";
import {
  createApplication,
  listApplications,
  listAssignedApplications,
  getApplication,
  updateApplication,
  withdrawApplication,
  patchApplicationStatus,
  sendWelcomePack,
  submitApplication,
  addDocument,
  listDocuments,
  deleteDocument,
  getLeaseForApplication,
  signLease,
} from "../controllers/application.controller.ts";
import {
  createApplicationSchema,
  updateApplicationSchema,
  patchApplicationStatusSchema,
  addDocumentSchema,
  signLeaseSchema,
} from "../validations/application.validation.ts";

const router = Router();

/**
 * @swagger
 * /applications:
 *   post:
 *     summary: Create a new rental application
 *     description: >
 *       Tenant submits an application for a published property (or a specific unit).
 *       Returns 409 if a non-withdrawn, non-rejected application already exists for the same property.
 *     tags: [Applications]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [propertyId, moveInDate, leaseDurationMonths]
 *             properties:
 *               propertyId:
 *                 type: string
 *                 format: uuid
 *               unitId:
 *                 type: string
 *                 format: uuid
 *                 description: Required if the property has multiple units
 *               moveInDate:
 *                 type: string
 *                 format: date
 *                 example: "2026-01-01"
 *               leaseDurationMonths:
 *                 type: integer
 *                 enum: [6, 12, 24]
 *               reason:
 *                 type: string
 *                 maxLength: 1000
 *     responses:
 *       201:
 *         description: Application created
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Application'
 *       400:
 *         description: Property not published, unit not available
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       409:
 *         description: Active application already exists for this property
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/", authenticate, requireRole(UserRole.TENANT), validate(createApplicationSchema), createApplication);

/**
 * @swagger
 * /applications:
 *   get:
 *     summary: List applications (role-aware)
 *     description: >
 *       Tenants see their own. Landlords see applications to their properties.
 *       Admins see all.
 *     tags: [Applications]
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
 *         description: Paginated application list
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
 *                         $ref: '#/components/schemas/Application'
 */
router.get("/", authenticate, listApplications);

/**
 * @swagger
 * /applications/assigned:
 *   get:
 *     summary: Agent — list applications assigned to me
 *     tags: [Applications]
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
 *         description: Paginated list of assigned applications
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
 *                         $ref: '#/components/schemas/Application'
 *       403:
 *         description: Agents only
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/assigned", authenticate, requireRole(UserRole.AGENT), listAssignedApplications);

/**
 * @swagger
 * /applications/{id}:
 *   get:
 *     summary: Get a single application
 *     description: Tenants see their own; landlords see applications to their properties; agents see assigned; admins see all.
 *     tags: [Applications]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Application detail
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Application'
 *       404:
 *         description: Not found or not accessible
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/:id", authenticate, getApplication);

/**
 * @swagger
 * /applications/{id}:
 *   put:
 *     summary: Update a draft application
 *     description: Only `draft` applications can be updated. Move-in date, duration, reason.
 *     tags: [Applications]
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
 *               moveInDate: { type: string, format: date }
 *               leaseDurationMonths: { type: integer, enum: [6, 12, 24] }
 *               reason: { type: string, maxLength: 1000 }
 *     responses:
 *       200:
 *         description: Application updated
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Application'
 *       400:
 *         description: Application is not in draft status
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.put("/:id", authenticate, requireRole(UserRole.TENANT), validate(updateApplicationSchema), updateApplication);

/**
 * @swagger
 * /applications/{id}:
 *   delete:
 *     summary: Withdraw (soft-delete) an application
 *     description: Sets status to `withdrawn` and soft-deletes. Cannot withdraw an already-approved application.
 *     tags: [Applications]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Application withdrawn
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       400:
 *         description: Cannot withdraw (already approved or withdrawn)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.delete("/:id", authenticate, requireRole(UserRole.TENANT), withdrawApplication);

/**
 * @swagger
 * /applications/{id}/status:
 *   patch:
 *     summary: Landlord/admin — update application status
 *     description: |
 *       **Allowed transitions:**
 *       - `submitted` → `under_review`, `approved`, `rejected`
 *       - `under_review` → `approved`, `rejected`
 *
 *       On **approval**: lease is auto-created, unit is reserved, competing applications are rejected.
 *     tags: [Applications]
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
 *                 enum: [under_review, approved, rejected]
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
 *                       $ref: '#/components/schemas/Application'
 *       400:
 *         description: Invalid transition
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       403:
 *         description: Landlord/admin only
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.patch("/:id/status", authenticate, validate(patchApplicationStatusSchema), patchApplicationStatus);

/**
 * @swagger
 * /applications/{id}/welcome-pack:
 *   post:
 *     summary: Send welcome pack to approved applicant (stub)
 *     description: Email not yet configured — returns 200 stub. Will trigger welcome email with move-in info when email is wired.
 *     tags: [Applications]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Welcome pack sent (stub)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 */
/**
 * @swagger
 * /applications/{id}/submit:
 *   post:
 *     summary: Submit a draft application for review (requires gov_id, income_proof and headshot documents)
 *     tags: [Applications]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses:
 *       200:
 *         description: Application submitted
 *       422:
 *         description: Missing documents
 */
router.post("/:id/submit", authenticate, requireRole(UserRole.TENANT), submitApplication);

router.post("/:id/welcome-pack", authenticate, sendWelcomePack);

/**
 * @swagger
 * /applications/{id}/documents:
 *   post:
 *     summary: Attach a document to the application
 *     description: >
 *       Upload file first via POST /media/upload. Submitting the same doc type replaces
 *       the previous one. Allowed types: gov_id, income_proof, headshot, employer_info, consent.
 *     tags: [Applications]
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
 *             required: [type, url, key]
 *             properties:
 *               type:
 *                 type: string
 *                 enum: [gov_id, income_proof, headshot, employer_info, consent]
 *               url:
 *                 type: string
 *                 format: uri
 *               key:
 *                 type: string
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
 *                       $ref: '#/components/schemas/ApplicationDocument'
 */
router.post("/:id/documents", authenticate, requireRole(UserRole.TENANT), validate(addDocumentSchema), addDocument);

/**
 * @swagger
 * /applications/{id}/documents:
 *   get:
 *     summary: List documents attached to an application
 *     tags: [Applications]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Document list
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
 *                         $ref: '#/components/schemas/ApplicationDocument'
 */
router.get("/:id/documents", authenticate, listDocuments);

/**
 * @swagger
 * /applications/{id}/documents/{docId}:
 *   delete:
 *     summary: Remove a document from an application
 *     tags: [Applications]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: path
 *         name: docId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Document removed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       404:
 *         description: Not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.delete("/:id/documents/:docId", authenticate, requireRole(UserRole.TENANT), deleteDocument);

/**
 * @swagger
 * /applications/{id}/lease:
 *   get:
 *     summary: Get the draft lease for an approved application
 *     description: Returns 404 until the landlord approves the application.
 *     tags: [Applications]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Lease detail
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Lease'
 *       404:
 *         description: Lease not yet created (application not approved)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/:id/lease", authenticate, getLeaseForApplication);

/**
 * @swagger
 * /applications/{id}/lease/sign:
 *   post:
 *     summary: Tenant — digitally sign the lease
 *     description: >
 *       Lease must be in `pending_signature` status. Signing activates the lease and
 *       marks the unit as `occupied`. Returns 409 if already signed.
 *     tags: [Applications]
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
 *             required: [signedName]
 *             properties:
 *               signedName:
 *                 type: string
 *                 description: Full legal name typed by the tenant as signature
 *                 example: Amara Okafor
 *     responses:
 *       200:
 *         description: Lease signed and activated
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Lease'
 *       400:
 *         description: Lease is not awaiting signature
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       409:
 *         description: Already signed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/:id/lease/sign", authenticate, requireRole(UserRole.TENANT), validate(signLeaseSchema), signLease);

export default router;
