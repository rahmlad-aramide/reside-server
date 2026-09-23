import { Entity, Column, ManyToOne, JoinColumn, DeleteDateColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";
import { PropertyUnit } from "./PropertyUnit.ts";

export enum ApplicationStatus {
  DRAFT = "draft",
  SUBMITTED = "submitted",
  UNDER_REVIEW = "under_review",
  APPROVED = "approved",
  REJECTED = "rejected",
  WITHDRAWN = "withdrawn",
}

@Entity("applications")
export class Application extends BaseEntity {
  @Column()
  tenantId!: string;

  @Column()
  propertyId!: string;

  @Column({ nullable: true })
  unitId!: string;

  @Column({ nullable: true })
  agentId!: string;

  @Column({ type: "enum", enum: ApplicationStatus, default: ApplicationStatus.DRAFT })
  status!: ApplicationStatus;

  @Column({ type: "int", default: 1 })
  step!: number;

  @Column({ type: "date", nullable: true })
  moveInDate!: Date;

  @Column({ type: "int", nullable: true })
  leaseDurationMonths!: number;

  @Column({ type: "text", nullable: true })
  reason!: string;

  @DeleteDateColumn()
  deletedAt!: Date;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "tenantId" })
  tenant!: User;

  @ManyToOne(() => Property)
  @JoinColumn({ name: "propertyId" })
  property!: Property;

  @ManyToOne(() => PropertyUnit, { nullable: true })
  @JoinColumn({ name: "unitId" })
  unit!: PropertyUnit;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: "agentId" })
  agent!: User;
}
