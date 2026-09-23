import { BaseEntity } from "./BaseEntity.ts";
import { Conversation } from "./Conversation.ts";
import { User } from "./User.ts";
export declare class ConversationParticipant extends BaseEntity {
    conversationId: string;
    userId: string;
    lastReadAt: Date;
    conversation: Conversation;
    user: User;
}
//# sourceMappingURL=ConversationParticipant.d.ts.map