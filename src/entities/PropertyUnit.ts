import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { Property } from "./Property.ts";

export enum UnitType {
  MINI_FLAT = "mini_flat",
  STUDIO = "studio",
  ONE_BED = "1_bed",
  TWO_BED = "2_bed",
  THREE_BED = "3_bed",
  FOUR_BED = "4_bed",
  FIVE_BED_PLUS = "5_bed_plus",
  DUPLEX = "duplex",
  PENTHOUSE = "penthouse",
  COMMERCIAL = "commercial",
}

export enum UnitStatus {
  AVAILABLE = "available",
  OCCUPIED = "occupied",
  MAINTENANCE = "maintenance",
  RESERVED = "reserved",
}

@Entity("property_units")
export class PropertyUnit extends BaseEntity {
  @Column()
  propertyId!: string;

  @Column()
  unitName!: string;

  @Column({ nullable: true })
  floor!: number;

  @Column({ type: "enum", enum: UnitType })
  type!: UnitType;

  @Column({ type: "bigint" })
  rentAmount!: number;

  @Column({ type: "enum", enum: UnitStatus, default: UnitStatus.AVAILABLE })
  status!: UnitStatus;

  @Column({ default: 0 })
  bedroomCount!: number;

  @Column({ default: 0 })
  bathroomCount!: number;

  @Column({ default: false })
  isFurnished!: boolean;

  @Column({ type: "text", nullable: true })
  description!: string;

  @ManyToOne(() => Property)
  @JoinColumn({ name: "propertyId" })
  property!: Property;
}
