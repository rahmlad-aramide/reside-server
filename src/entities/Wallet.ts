import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";

export enum ReceiptPreference {
  EMAIL = "email",
  SMS = "sms",
  BOTH = "both",
  NONE = "none",
}

@Entity("wallets")
export class Wallet extends BaseEntity {
  @Column()
  userId!: string;

  @Column({ type: "bigint", default: 0 })
  balance!: number;

  @Column({ type: "bigint", default: 0 })
  totalDeposited!: number;

  @Column({ type: "bigint", default: 0 })
  totalSpent!: number;

  @Column({ default: false })
  autoSaveForRent!: boolean;

  @Column({ default: false })
  interestInvestment!: boolean;

  @Column({ type: "bigint", default: 0 })
  lowBalanceAlertThreshold!: number;

  @Column({ type: "enum", enum: ReceiptPreference, default: ReceiptPreference.EMAIL })
  receiptPreference!: ReceiptPreference;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user!: User;
}
