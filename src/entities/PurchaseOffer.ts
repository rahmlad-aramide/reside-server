import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { SaleListing } from "./SaleListing.ts";
import { User } from "./User.ts";

export enum OfferStatus {
  PENDING = "pending",
  COUNTERED = "countered",
  ACCEPTED = "accepted",
  REJECTED = "rejected",
  WITHDRAWN = "withdrawn",
}

@Entity("purchase_offers")
export class PurchaseOffer extends BaseEntity {
  @Column()
  saleListingId!: string;

  @Column()
  buyerId!: string;

  @Column({ type: "bigint" })
  offerAmount!: number;

  @Column({ type: "enum", enum: OfferStatus, default: OfferStatus.PENDING })
  status!: OfferStatus;

  @Column({ type: "text", nullable: true })
  message!: string;

  @Column({ type: "bigint", nullable: true })
  counterAmount!: number;

  @Column({ type: "timestamp", nullable: true })
  expiresAt!: Date;

  @Column({ type: "varchar", nullable: true })
  offerType!: string;

  @Column({ type: "date", nullable: true })
  preferredClosing!: string;

  @Column({ type: "bigint", nullable: true })
  depositAmount!: number;

  @ManyToOne(() => SaleListing)
  @JoinColumn({ name: "saleListingId" })
  saleListing!: SaleListing;

  @ManyToOne(() => User)
  @JoinColumn({ name: "buyerId" })
  buyer!: User;
}
