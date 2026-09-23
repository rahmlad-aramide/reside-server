import { AppDataSource } from "../data-source.js";
import { Conversation } from "../entities/Conversation.js";
import { ConversationParticipant } from "../entities/ConversationParticipant.js";
import { Message } from "../entities/Message.js";
import { User } from "../entities/User.js";
const convRepo = () => AppDataSource.getRepository(Conversation);
const partRepo = () => AppDataSource.getRepository(ConversationParticipant);
const msgRepo = () => AppDataSource.getRepository(Message);
export const listConversationsService = async (userId, page, limit) => {
    const [participants, total] = await partRepo().findAndCount({
        where: { userId },
        relations: { conversation: true },
        order: { conversation: { lastMessageAt: "DESC" } },
        skip: (page - 1) * limit,
        take: limit,
    });
    const data = await Promise.all(participants.map(async (p) => {
        const otherParticipants = await partRepo().find({
            where: { conversationId: p.conversationId },
            relations: { user: true },
        });
        const lastMessage = await msgRepo().findOne({
            where: { conversationId: p.conversationId },
            order: { sentAt: "DESC" },
        });
        return {
            ...p.conversation,
            participants: otherParticipants.map((op) => ({
                userId: op.userId,
                user: op.user,
                lastReadAt: op.lastReadAt,
            })),
            lastMessage,
            lastReadAt: p.lastReadAt,
        };
    }));
    return { data, total };
};
export const startConversationService = async (userId, recipientId) => {
    if (userId === recipientId)
        throw Object.assign(new Error("Cannot start conversation with yourself"), { statusCode: 400 });
    const recipient = await AppDataSource.getRepository(User).findOne({ where: { id: recipientId } });
    if (!recipient)
        throw Object.assign(new Error("User not found"), { statusCode: 404 });
    // Check if conversation already exists between these two users
    const existing = await AppDataSource.query(`SELECT cp1."conversationId"
     FROM conversation_participants cp1
     JOIN conversation_participants cp2 ON cp1."conversationId" = cp2."conversationId"
     WHERE cp1."userId" = $1 AND cp2."userId" = $2`, [userId, recipientId]);
    if (existing.length > 0) {
        const conv = await convRepo().findOne({ where: { id: existing[0].conversationId } });
        return conv;
    }
    const conv = convRepo().create({});
    await convRepo().save(conv);
    const p1 = partRepo().create({ conversationId: conv.id, userId });
    const p2 = partRepo().create({ conversationId: conv.id, userId: recipientId });
    await partRepo().save([p1, p2]);
    return conv;
};
export const getConversationService = async (conversationId, userId) => {
    const participant = await partRepo().findOne({ where: { conversationId, userId } });
    if (!participant)
        throw Object.assign(new Error("Conversation not found"), { statusCode: 404 });
    const [messages, total] = await msgRepo().findAndCount({
        where: { conversationId },
        relations: { sender: true },
        order: { sentAt: "ASC" },
    });
    const participants = await partRepo().find({
        where: { conversationId },
        relations: { user: true },
    });
    return { conversationId, participants, messages, total };
};
export const sendMessageService = async (conversationId, senderId, content) => {
    const participant = await partRepo().findOne({ where: { conversationId, userId: senderId } });
    if (!participant)
        throw Object.assign(new Error("Conversation not found"), { statusCode: 404 });
    const message = msgRepo().create({
        conversationId,
        senderId,
        content,
        sentAt: new Date(),
    });
    await msgRepo().save(message);
    await convRepo().update(conversationId, { lastMessageAt: new Date() });
    return message;
};
export const markConversationReadService = async (conversationId, userId) => {
    const participant = await partRepo().findOne({ where: { conversationId, userId } });
    if (!participant)
        throw Object.assign(new Error("Conversation not found"), { statusCode: 404 });
    await partRepo().update(participant.id, { lastReadAt: new Date() });
};
//# sourceMappingURL=conversation.service.js.map