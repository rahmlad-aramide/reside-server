var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.js";
import { Conversation } from "./Conversation.js";
import { User } from "./User.js";
let Message = class Message extends BaseEntity {
    conversationId;
    senderId;
    content;
    sentAt;
    conversation;
    sender;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], Message.prototype, "conversationId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Message.prototype, "senderId", void 0);
__decorate([
    Column({ type: "text" }),
    __metadata("design:type", String)
], Message.prototype, "content", void 0);
__decorate([
    Column({ type: "timestamp" }),
    __metadata("design:type", Date)
], Message.prototype, "sentAt", void 0);
__decorate([
    ManyToOne(() => Conversation, { onDelete: "CASCADE" }),
    JoinColumn({ name: "conversationId" }),
    __metadata("design:type", Conversation)
], Message.prototype, "conversation", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "senderId" }),
    __metadata("design:type", User)
], Message.prototype, "sender", void 0);
Message = __decorate([
    Entity("messages")
], Message);
export { Message };
//# sourceMappingURL=Message.js.map