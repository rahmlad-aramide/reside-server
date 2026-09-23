import { Entity, Column, ManyToOne, JoinColumn, Unique } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";

@Entity("waitlist_entries")
@Unique(["tenantId", "propertyId"])
export class WaitlistEntry extends BaseEntity {
  @Column()
  tenantId!: string;

  @Column()
  propertyId!: string;

  @Column({ type: "int" })
  position!: number;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "tenantId" })
  tenant!: User;

  @ManyToOne(() => Property, { onDelete: "CASCADE" })
  @JoinColumn({ name: "propertyId" })
  property!: Property;
}
