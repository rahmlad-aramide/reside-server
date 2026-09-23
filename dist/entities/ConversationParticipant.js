var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, Column, ManyToOne, JoinColumn, Unique } from "typeorm";
import { BaseEntity } from "./BaseEntity.js";
import { Conversation } from "./Conversation.js";
import { User } from "./User.js";
let ConversationParticipant = class ConversationParticipant extends BaseEntity {
    conversationId;
    userId;
    lastReadAt;
    conversation;
    user;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], ConversationParticipant.prototype, "conversationId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], ConversationParticipant.prototype, "userId", void 0);
__decorate([
    Column({ type: "timestamp", nullable: true }),
    __metadata("design:type", Date)
], ConversationParticipant.prototype, "lastReadAt", void 0);
__decorate([
    ManyToOne(() => Conversation, { onDelete: "CASCADE" }),
    JoinColumn({ name: "conversationId" }),
    __metadata("design:type", Conversation)
], ConversationParticipant.prototype, "conversation", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "userId" }),
    __metadata("design:type", User)
], ConversationParticipant.prototype, "user", void 0);
ConversationParticipant = __decorate([
    Entity("conversation_participants"),
    Unique(["conversationId", "userId"])
], ConversationParticipant);
export { ConversationParticipant };
//# sourceMappingURL=ConversationParticipant.js.map