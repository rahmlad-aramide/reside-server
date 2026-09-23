import { Entity, Column, ManyToOne, JoinColumn, Unique } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { Conversation } from "./Conversation.ts";
import { User } from "./User.ts";

@Entity("conversation_participants")
@Unique(["conversationId", "userId"])
export class ConversationParticipant extends BaseEntity {
  @Column()
  conversationId!: string;

  @Column()
  userId!: string;

  @Column({ type: "timestamp", nullable: true })
  lastReadAt!: Date;

  @ManyToOne(() => Conversation, { onDelete: "CASCADE" })
  @JoinColumn({ name: "conversationId" })
  conversation!: Conversation;

  @ManyToOne(() => User)
  @JoinColumn({ name: "userId" })
  user!: User;
}
