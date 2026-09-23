import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { Lease } from "./Lease.ts";
import { User } from "./User.ts";

export enum RenewalStatus {
  PENDING = "pending",
  APPROVED = "approved",
  REJECTED = "rejected",
}

@Entity("renewal_requests")
export class RenewalRequest extends BaseEntity {
  @Column()
  leaseId!: string;

  @Column()
  tenantId!: string;

  @Column({ type: "int" })
  durationMonths!: number;

  @Column({ type: "enum", enum: RenewalStatus, default: RenewalStatus.PENDING })
  status!: RenewalStatus;

  @ManyToOne(() => Lease, { onDelete: "CASCADE" })
  @JoinColumn({ name: "leaseId" })
  lease!: Lease;

  @ManyToOne(() => User)
  @JoinColumn({ name: "tenantId" })
  tenant!: User;
}
