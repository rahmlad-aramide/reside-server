import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { MoveOutRecord, MoveOutChecklistItem } from "./MoveOutRecord.ts";

@Entity("move_out_checklists")
export class MoveOutChecklist extends BaseEntity {
  @Column()
  moveOutRecordId!: string;

  @Column({ type: "enum", enum: MoveOutChecklistItem })
  item!: MoveOutChecklistItem;

  @Column({ default: false })
  isCompleted!: boolean;

  @Column({ type: "timestamp", nullable: true })
  completedAt!: Date;

  @ManyToOne(() => MoveOutRecord, { onDelete: "CASCADE" })
  @JoinColumn({ name: "moveOutRecordId" })
  moveOutRecord!: MoveOutRecord;
}
