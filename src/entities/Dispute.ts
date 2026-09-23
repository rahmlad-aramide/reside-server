import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";
import { Lease } from "./Lease.ts";

export enum DisputeStatus {
  OPEN = "open",
  UNDER_REVIEW = "under_review",
  RESOLVED = "resolved",
  CLOSED = "closed",
}

@Entity("disputes")
export class Dispute extends BaseEntity {
  @Column()
  raisedById!: string;

  @Column()
  propertyId!: string;

  @Column({ nullable: true })
  leaseId!: string;

  @Column({ type: "text" })
  description!: string;

  @Column({ type: "enum", enum: DisputeStatus, default: DisputeStatus.OPEN })
  status!: DisputeStatus;

  @ManyToOne(() => User)
  @JoinColumn({ name: "raisedById" })
  raisedBy!: User;

  @ManyToOne(() => Property)
  @JoinColumn({ name: "propertyId" })
  property!: Property;

  @ManyToOne(() => Lease, { nullable: true })
  @JoinColumn({ name: "leaseId" })
  lease!: Lease;
}
