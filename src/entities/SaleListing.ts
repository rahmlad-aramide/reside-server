import { Entity, Column, ManyToOne, JoinColumn, DeleteDateColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { Property } from "./Property.ts";
import { User } from "./User.ts";

export enum SaleListingStatus {
  DRAFT = "draft",
  ACTIVE = "active",
  UNDER_OFFER = "under_offer",
  SOLD = "sold",
  WITHDRAWN = "withdrawn",
}

@Entity("sale_listings")
export class SaleListing extends BaseEntity {
  @Column()
  propertyId!: string;

  @Column()
  sellerId!: string;

  @Column({ type: "bigint" })
  askingPrice!: number;

  @Column({ type: "enum", enum: SaleListingStatus, default: SaleListingStatus.DRAFT })
  status!: SaleListingStatus;

  @Column({ type: "text", nullable: true })
  negotiable!: boolean;

  @Column({ type: "jsonb", nullable: true })
  legalDocuments!: { type: string; url: string; key: string }[];

  @Column({ type: "text", nullable: true })
  sellerNote!: string;

  @DeleteDateColumn()
  deletedAt!: Date;

  @ManyToOne(() => Property)
  @JoinColumn({ name: "propertyId" })
  property!: Property;

  @ManyToOne(() => User)
  @JoinColumn({ name: "sellerId" })
  seller!: User;
}
