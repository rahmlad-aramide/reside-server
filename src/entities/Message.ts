import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { Conversation } from "./Conversation.ts";
import { User } from "./User.ts";

@Entity("messages")
export class Message extends BaseEntity {
  @Column()
  conversationId!: string;

  @Column()
  senderId!: string;

  @Column({ type: "text" })
  content!: string;

  @Column({ type: "timestamp" })
  sentAt!: Date;

  @ManyToOne(() => Conversation, { onDelete: "CASCADE" })
  @JoinColumn({ name: "conversationId" })
  conversation!: Conversation;

  @ManyToOne(() => User)
  @JoinColumn({ name: "senderId" })
  sender!: User;
}
