import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { Lease } from "./Lease.ts";

export enum MoveOutStatus {
  INITIATED = "initiated",
  CHECKLIST_PENDING = "checklist_pending",
  INSPECTION_SCHEDULED = "inspection_scheduled",
  INSPECTION_DONE = "inspection_done",
  REFUND_PROCESSING = "refund_processing",
  COMPLETED = "completed",
}

export enum MoveOutChecklistItem {
  KEYS_RETURNED = "keys_returned",
  UTILITIES_CLEARED = "utilities_cleared",
  REPAIRS_DONE = "repairs_done",
  CLEANING_DONE = "cleaning_done",
  BELONGINGS_REMOVED = "belongings_removed",
  FORWARDING_ADDRESS = "forwarding_address",
  METER_READING = "meter_reading",
  INSPECTION_BOOKED = "inspection_booked",
}

@Entity("move_out_records")
export class MoveOutRecord extends BaseEntity {
  @Column()
  leaseId!: string;

  @Column({ type: "enum", enum: MoveOutStatus, default: MoveOutStatus.INITIATED })
  status!: MoveOutStatus;

  @Column({ type: "text", nullable: true })
  landlordNote!: string;

  @Column({ type: "timestamp", nullable: true })
  scheduledInspectionDate!: Date;

  @Column({ type: "bigint", nullable: true })
  refundEstimate!: number;

  @ManyToOne(() => Lease, { onDelete: "CASCADE" })
  @JoinColumn({ name: "leaseId" })
  lease!: Lease;
}
