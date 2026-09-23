import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { Property } from "./Property.ts";

export enum ReportCategory {
  NOISE = "noise",
  SAFETY = "safety",
  MAINTENANCE = "maintenance",
  FRAUD = "fraud",
  OTHER = "other",
}

@Entity("anonymous_reports")
export class AnonymousReport extends BaseEntity {
  @Column({ type: "text" })
  description!: string;

  @Column({ type: "enum", enum: ReportCategory })
  category!: ReportCategory;

  @Column({ nullable: true })
  propertyId!: string;

  @ManyToOne(() => Property, { nullable: true })
  @JoinColumn({ name: "propertyId" })
  property!: Property;
}
