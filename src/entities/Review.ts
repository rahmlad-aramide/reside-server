import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";

@Entity("reviews")
export class Review extends BaseEntity {
  @Column()
  tenantId!: string;

  @Column()
  propertyId!: string;

  @Column({ type: "int" })
  rating!: number;

  @Column({ type: "text", nullable: true })
  content!: string;

  @Column({ default: false })
  isVerified!: boolean;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "tenantId" })
  tenant!: User;

  @ManyToOne(() => Property, { onDelete: "CASCADE" })
  @JoinColumn({ name: "propertyId" })
  property!: Property;
}
