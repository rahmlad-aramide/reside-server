import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { Lease } from "./Lease.ts";
import { User } from "./User.ts";

@Entity("lease_signatures")
export class LeaseSignature extends BaseEntity {
  @Column()
  leaseId!: string;

  @Column()
  tenantId!: string;

  @Column()
  signedName!: string;

  @Column({ nullable: true })
  ipAddress!: string;

  @Column({ nullable: true })
  userAgent!: string;

  @Column({ type: "timestamp" })
  signedAt!: Date;

  @ManyToOne(() => Lease, { onDelete: "CASCADE" })
  @JoinColumn({ name: "leaseId" })
  lease!: Lease;

  @ManyToOne(() => User)
  @JoinColumn({ name: "tenantId" })
  tenant!: User;
}
