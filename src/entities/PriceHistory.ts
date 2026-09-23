import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { Property } from "./Property.ts";

@Entity("price_histories")
export class PriceHistory extends BaseEntity {
  @Column()
  propertyId!: string;

  @Column({ type: "bigint" })
  oldPrice!: number;

  @Column({ type: "bigint" })
  newPrice!: number;

  @ManyToOne(() => Property, { onDelete: "CASCADE" })
  @JoinColumn({ name: "propertyId" })
  property!: Property;
}
