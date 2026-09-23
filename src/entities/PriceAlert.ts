import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";

@Entity("price_alerts")
export class PriceAlert extends BaseEntity {
  @Column()
  tenantId!: string;

  @Column()
  propertyId!: string;

  @Column({ type: "bigint", nullable: true })
  targetPrice!: number;

  @Column({ default: true })
  isActive!: boolean;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "tenantId" })
  tenant!: User;

  @ManyToOne(() => Property, { onDelete: "CASCADE" })
  @JoinColumn({ name: "propertyId" })
  property!: Property;
}
