import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { PurchaseOffer } from "./PurchaseOffer.ts";
import { User } from "./User.ts";

export enum EscrowStatus {
  PENDING_DEPOSIT = "pending_deposit",
  FUNDED = "funded",
  CONDITIONS_MET = "conditions_met",
  RELEASED = "released",
  REFUNDED = "refunded",
  DISPUTED = "disputed",
}

@Entity("escrows")
export class Escrow extends BaseEntity {
  @Column()
  offerId!: string;

  @Column()
  buyerId!: string;

  @Column()
  sellerId!: string;

  @Column({ type: "bigint" })
  amount!: number;

  @Column({ type: "enum", enum: EscrowStatus, default: EscrowStatus.PENDING_DEPOSIT })
  status!: EscrowStatus;

  @Column({ nullable: true })
  paystackReference!: string;

  @Column({ type: "timestamp", nullable: true })
  fundedAt!: Date;

  @Column({ type: "timestamp", nullable: true })
  releasedAt!: Date;

  @ManyToOne(() => PurchaseOffer)
  @JoinColumn({ name: "offerId" })
  offer!: PurchaseOffer;

  @ManyToOne(() => User)
  @JoinColumn({ name: "buyerId" })
  buyer!: User;

  @ManyToOne(() => User)
  @JoinColumn({ name: "sellerId" })
  seller!: User;
}
