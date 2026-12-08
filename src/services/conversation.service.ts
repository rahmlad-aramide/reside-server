import { AppDataSource } from "../data-source.ts";
import { Conversation } from "../entities/Conversation.ts";
import { ConversationParticipant } from "../entities/ConversationParticipant.ts";
import { Message } from "../entities/Message.ts";
import { User, UserRole } from "../entities/User.ts";

const convRepo = () => AppDataSource.getRepository(Conversation);
const partRepo = () => AppDataSource.getRepository(ConversationParticipant);
const msgRepo = () => AppDataSource.getRepository(Message);

export const listConversationsService = async (userId: string, page: number, limit: number) => {
  const [participants, total] = await partRepo().findAndCount({
    where: { userId },
    relations: { conversation: true },
    order: { conversation: { lastMessageAt: "DESC" } },
    skip: (page - 1) * limit,
    take: limit,
  });

  const data = await Promise.all(
    participants.map(async (p) => {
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
    }),
  );

  return { data, total };
};

export const startConversationService = async (userId: string, recipientId: string) => {
  if (userId === recipientId)
    throw Object.assign(new Error("Cannot start conversation with yourself"), { statusCode: 400 });

  const recipient = await AppDataSource.getRepository(User).findOne({ where: { id: recipientId } });
  if (!recipient) throw Object.assign(new Error("User not found"), { statusCode: 404 });

  // Check if conversation already exists between these two users
  const existing = await AppDataSource.query(
    `SELECT cp1."conversationId"
     FROM conversation_participants cp1
     JOIN conversation_participants cp2 ON cp1."conversationId" = cp2."conversationId"
     WHERE cp1."userId" = $1 AND cp2."userId" = $2`,
    [userId, recipientId],
  ) as { conversationId: string }[];

  if (existing.length > 0) {
    const conv = await convRepo().findOne({ where: { id: existing[0]!.conversationId } });
    return conv;
  }

  const conv = convRepo().create({} as never) as unknown as Conversation;
  await convRepo().save(conv);

  const p1 = partRepo().create({ conversationId: conv.id, userId } as never) as unknown as ConversationParticipant;
  const p2 = partRepo().create({ conversationId: conv.id, userId: recipientId } as never) as unknown as ConversationParticipant;
  await partRepo().save([p1, p2]);

  return conv;
};

export const getConversationService = async (conversationId: string, userId: string) => {
  const participant = await partRepo().findOne({ where: { conversationId, userId } });
  if (!participant) throw Object.assign(new Error("Conversation not found"), { statusCode: 404 });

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

export const sendMessageService = async (
  conversationId: string,
  senderId: string,
  content: string,
) => {
  const participant = await partRepo().findOne({ where: { conversationId, userId: senderId } });
  if (!participant) throw Object.assign(new Error("Conversation not found"), { statusCode: 404 });

  const message = msgRepo().create({
    conversationId,
    senderId,
    content,
    sentAt: new Date(),
  } as never) as unknown as Message;
  await msgRepo().save(message);

  await convRepo().update(conversationId, { lastMessageAt: new Date() } as never);

  return message;
};

export const markConversationReadService = async (conversationId: string, userId: string) => {
  const participant = await partRepo().findOne({ where: { conversationId, userId } });
  if (!participant) throw Object.assign(new Error("Conversation not found"), { statusCode: 404 });

  await partRepo().update(participant.id, { lastReadAt: new Date() } as never);
};

/**
 * The "Real Estate Legal Advisor" chat: a normal conversation with the advisor account.
 * Advisor = user whose email is LEGAL_ADVISOR_EMAIL, else the oldest admin.
 */
export const getLegalAdvisorConversationService = async (userId: string) => {
  const userRepo = AppDataSource.getRepository(User);
  const email = process.env["LEGAL_ADVISOR_EMAIL"];
  const advisor = (email ? await userRepo.findOne({ where: { email } }) : null)
    ?? (await userRepo.findOne({ where: { role: UserRole.ADMIN }, order: { createdAt: "ASC" } }));
  if (!advisor) throw Object.assign(new Error("No legal advisor is available right now"), { statusCode: 503 });
  if (advisor.id === userId) throw Object.assign(new Error("You are the legal advisor"), { statusCode: 400 });
  const conv = await startConversationService(userId, advisor.id);
  return { conversationId: conv!.id, advisor: { id: advisor.id, firstName: advisor.firstName, lastName: advisor.lastName } };
};
