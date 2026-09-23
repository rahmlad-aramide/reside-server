import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { Property } from "./Property.ts";

export enum FloorPlanType {
  TWO_D = "2d",
  THREE_D = "3d",
}

@Entity("floor_plans")
export class FloorPlan extends BaseEntity {
  @Column()
  propertyId!: string;

  @Column()
  url!: string;

  @Column()
  key!: string;

  @Column({ type: "enum", enum: FloorPlanType, default: FloorPlanType.TWO_D })
  type!: FloorPlanType;

  @ManyToOne(() => Property, { onDelete: "CASCADE" })
  @JoinColumn({ name: "propertyId" })
  property!: Property;
}
