import { Entity, Column, ManyToOne, JoinColumn, DeleteDateColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";

export enum PropertyType {
  APARTMENT = "apartment",
  DUPLEX = "duplex",
  BUNGALOW = "bungalow",
  STUDIO = "studio",
  COMMERCIAL = "commercial",
  LAND = "land",
  STOREY_BUILDING = "storey_building",
  TERRACE = "terrace",
  SEMI_DETACHED = "semi_detached",
  DETACHED = "detached",
  PENTHOUSE = "penthouse",
}

export enum PropertyStatus {
  DRAFT = "draft",
  PENDING_REVIEW = "pending_review",
  PUBLISHED = "published",
  RENTED = "rented",
  FOR_SALE = "for_sale",
  SOLD = "sold",
  ARCHIVED = "archived",
}

export enum PropertyPurpose {
  RENT = "rent",
  SALE = "sale",
  BOTH = "both",
}

@Entity("properties")
export class Property extends BaseEntity {
  @Column()
  landlordId!: string;

  @Column()
  title!: string;

  @Column({ type: "text", nullable: true })
  description!: string;

  @Column({ type: "enum", enum: PropertyType })
  type!: PropertyType;

  @Column({ type: "enum", enum: PropertyStatus, default: PropertyStatus.DRAFT })
  status!: PropertyStatus;

  @Column({ type: "enum", enum: PropertyPurpose, default: PropertyPurpose.RENT })
  purpose!: PropertyPurpose;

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

  @Column({ nullable: true })
  nearestLandmark!: string;

  @Column({ type: "int", default: 0 })
  totalUnits!: number;

  @Column({ type: "int", default: 0 })
  availableUnits!: number;

  @Column({ type: "bigint", default: 0 })
  basePrice!: number;

  @Column({ type: "decimal", precision: 5, scale: 2, default: 10 })
  agreementFeePercent!: number;

  @Column({ type: "decimal", precision: 5, scale: 2, default: 5 })
  cautionFeePercent!: number;

  @Column({ type: "jsonb", nullable: true })
  amenities!: string[];

  @Column({ default: false })
  isFeatured!: boolean;

  @Column({ nullable: true })
  walkScore!: number;

  @Column({ nullable: true })
  transitScore!: number;

  @Column({ type: "date", nullable: true })
  availableFrom!: Date;

  @Column({ type: "int", nullable: true })
  totalAreaSqm!: number;

  @DeleteDateColumn()
  deletedAt!: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: "landlordId" })
  landlord!: User;
}
