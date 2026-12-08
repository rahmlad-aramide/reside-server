import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.ts";
import { validate } from "../middlewares/validate.middleware.ts";
import { startConversationSchema, sendMessageSchema } from "../validations/comms.validation.ts";
import {
  listConversations,
  startConversation,
  getConversation,
  sendMessage,
  markConversationRead,
  getLegalAdvisorConversation,
} from "../controllers/conversation.controller.ts";

const router = Router();

/**
 * @swagger
 * /conversations:
 *   get:
 *     summary: List own conversations (newest message first)
 *     tags: [Messaging]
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
 *         description: Paginated conversation list with last message preview
 */
router.get("/", authenticate, listConversations);

/**
 * @swagger
 * /conversations:
 *   post:
 *     summary: Start a new conversation with another user
 *     description: If a conversation already exists between these two users, returns the existing one.
 *     tags: [Messaging]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [recipientId]
 *             properties:
 *               recipientId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       201:
 *         description: Conversation (new or existing)
 */
router.post("/", authenticate, validate(startConversationSchema), startConversation);

/**
 * @swagger
 * /conversations/{id}:
 *   get:
 *     summary: Get a conversation with its full message history
 *     tags: [Messaging]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Conversation with participants and messages
 *       404:
 *         description: Not found or not a participant
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
/**
 * @swagger
 * /conversations/legal-advisor:
 *   get:
 *     summary: Get (or start) the current user's conversation with the legal advisor
 *     tags: [Messaging]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: "{ conversationId, advisor }"
 */
router.get("/legal-advisor", authenticate, getLegalAdvisorConversation);

router.get("/:id", authenticate, getConversation);

/**
 * @swagger
 * /conversations/{id}/messages:
 *   post:
 *     summary: Send a message in a conversation
 *     tags: [Messaging]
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
 *             required: [content]
 *             properties:
 *               content:
 *                 type: string
 *                 maxLength: 5000
 *     responses:
 *       201:
 *         description: Message sent
 */
router.post("/:id/messages", authenticate, validate(sendMessageSchema), sendMessage);

/**
 * @swagger
 * /conversations/{id}/read:
 *   post:
 *     summary: Mark a conversation as read (updates lastReadAt)
 *     tags: [Messaging]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Marked as read
 */
router.post("/:id/read", authenticate, markConversationRead);

export default router;
