import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Lease } from "./Lease.ts";

export enum CommissionStatus {
  PENDING = "pending",
  PAID = "paid",
}

@Entity("commissions")
export class Commission extends BaseEntity {
  @Column()
  agentId!: string;

  @Column()
  leaseId!: string;

  @Column({ type: "bigint" })
  amount!: number;

  @Column({ type: "enum", enum: CommissionStatus, default: CommissionStatus.PENDING })
  status!: CommissionStatus;

  @Column({ type: "timestamp", nullable: true })
  paidAt!: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: "agentId" })
  agent!: User;

  @ManyToOne(() => Lease)
  @JoinColumn({ name: "leaseId" })
  lease!: Lease;
}
