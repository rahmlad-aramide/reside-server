import { Entity, Column } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";

@Entity("comparable_sales")
export class ComparableSale extends BaseEntity {
  @Column()
  address!: string;

  @Column({ nullable: true })
  lga!: string;

  @Column()
  state!: string;

  @Column({ type: "decimal", precision: 10, scale: 7, nullable: true })
  latitude!: number;

  @Column({ type: "decimal", precision: 10, scale: 7, nullable: true })
  longitude!: number;

  @Column()
  propertyType!: string;

  @Column({ type: "bigint" })
  salePrice!: number;

  @Column({ type: "date" })
  soldAt!: Date;

  @Column({ type: "int", nullable: true })
  bedroomCount!: number;

  @Column({ type: "int", nullable: true })
  areaSqm!: number;
}
