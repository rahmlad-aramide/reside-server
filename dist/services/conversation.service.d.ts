import { Conversation } from "../entities/Conversation.ts";
import { ConversationParticipant } from "../entities/ConversationParticipant.ts";
import { Message } from "../entities/Message.ts";
import { User } from "../entities/User.ts";
export declare const listConversationsService: (userId: string, page: number, limit: number) => Promise<{
    data: {
        participants: {
            userId: string;
            user: User;
            lastReadAt: Date;
        }[];
        lastMessage: Message | null;
        lastReadAt: Date;
        lastMessageAt: Date;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }[];
    total: number;
}>;
export declare const startConversationService: (userId: string, recipientId: string) => Promise<Conversation | null>;
export declare const getConversationService: (conversationId: string, userId: string) => Promise<{
    conversationId: string;
    participants: ConversationParticipant[];
    messages: Message[];
    total: number;
}>;
export declare const sendMessageService: (conversationId: string, senderId: string, content: string) => Promise<Message>;
export declare const markConversationReadService: (conversationId: string, userId: string) => Promise<void>;
//# sourceMappingURL=conversation.service.d.ts.map