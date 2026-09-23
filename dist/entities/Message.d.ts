import { BaseEntity } from "./BaseEntity.ts";
import { Conversation } from "./Conversation.ts";
import { User } from "./User.ts";
export declare class Message extends BaseEntity {
    conversationId: string;
    senderId: string;
    content: string;
    sentAt: Date;
    conversation: Conversation;
    sender: User;
}
//# sourceMappingURL=Message.d.ts.map