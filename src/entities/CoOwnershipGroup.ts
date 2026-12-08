import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { Property } from "./Property.ts";

export enum CoOwnershipStatus {
  FORMING = "forming",
  ACTIVE = "active",
  DISSOLVED = "dissolved",
}

@Entity("co_ownership_groups")
export class CoOwnershipGroup extends BaseEntity {
  @Column()
  propertyId!: string;

  @Column()
  name!: string;

  @Column({ type: "int" })
  maxMembers!: number;

  @Column({ type: "bigint" })
  totalPrice!: number;

  @Column({ type: "enum", enum: CoOwnershipStatus, default: CoOwnershipStatus.FORMING })
  status!: CoOwnershipStatus;

  @Column({ type: "jsonb", nullable: true })
  agreement!: { structure?: string; exit?: string; management?: string } | null;

  @ManyToOne(() => Property)
  @JoinColumn({ name: "propertyId" })
  property!: Property;
}
