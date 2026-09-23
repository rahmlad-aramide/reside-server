import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { Lease } from "./Lease.ts";

export enum InspectionStatus {
  IN_PROGRESS = "in_progress",
  COMPLETED = "completed",
}

@Entity("move_in_inspections")
export class MoveInInspection extends BaseEntity {
  @Column()
  leaseId!: string;

  @Column({ type: "enum", enum: InspectionStatus, default: InspectionStatus.IN_PROGRESS })
  status!: InspectionStatus;

  @Column({ type: "timestamp", nullable: true })
  completedAt!: Date;

  @ManyToOne(() => Lease, { onDelete: "CASCADE" })
  @JoinColumn({ name: "leaseId" })
  lease!: Lease;
}
