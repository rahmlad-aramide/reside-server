import { Entity, Column } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";

@Entity("conversations")
export class Conversation extends BaseEntity {
  @Column({ type: "timestamp", nullable: true })
  lastMessageAt!: Date;
}
