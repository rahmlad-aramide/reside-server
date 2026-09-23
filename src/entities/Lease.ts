import { Entity, Column, ManyToOne, JoinColumn, DeleteDateColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";
import { PropertyUnit } from "./PropertyUnit.ts";
import { Application } from "./Application.ts";

export enum LeaseStatus {
  PENDING_SIGNATURE = "pending_signature",
  ACTIVE = "active",
  EXPIRED = "expired",
  TERMINATED = "terminated",
  RENEWED = "renewed",
}

@Entity("leases")
export class Lease extends BaseEntity {
  @Column()
  applicationId!: string;

  @Column()
  tenantId!: string;

  @Column()
  propertyId!: string;

  @Column({ nullable: true })
  unitId!: string;

  @Column()
  landlordId!: string;

  @Column({ type: "enum", enum: LeaseStatus, default: LeaseStatus.PENDING_SIGNATURE })
  status!: LeaseStatus;

  @Column({ type: "date" })
  startDate!: Date;

  @Column({ type: "date" })
  endDate!: Date;

  @Column({ type: "bigint" })
  monthlyRent!: number;

  @Column({ type: "bigint" })
  agreementFee!: number;

  @Column({ type: "bigint" })
  cautionFee!: number;

  @DeleteDateColumn()
  deletedAt!: Date;

  @ManyToOne(() => Application)
  @JoinColumn({ name: "applicationId" })
  application!: Application;

  @ManyToOne(() => User)
  @JoinColumn({ name: "tenantId" })
  tenant!: User;

  @ManyToOne(() => Property)
  @JoinColumn({ name: "propertyId" })
  property!: Property;

  @ManyToOne(() => PropertyUnit, { nullable: true })
  @JoinColumn({ name: "unitId" })
  unit!: PropertyUnit;

  @ManyToOne(() => User)
  @JoinColumn({ name: "landlordId" })
  landlord!: User;
}
