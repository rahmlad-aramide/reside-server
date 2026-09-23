import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { Property } from "./Property.ts";

@Entity("property_photos")
export class PropertyPhoto extends BaseEntity {
  @Column()
  propertyId!: string;

  @Column()
  url!: string;

  @Column()
  key!: string;

  @Column({ type: "int", default: 0 })
  order!: number;

  @Column({ nullable: true })
  caption!: string;

  @ManyToOne(() => Property, { onDelete: "CASCADE" })
  @JoinColumn({ name: "propertyId" })
  property!: Property;
}
