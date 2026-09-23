import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { Wallet } from "./Wallet.ts";

export enum WalletTransactionType {
  DEPOSIT = "deposit",
  WITHDRAWAL = "withdrawal",
  RENT_PAYMENT = "rent_payment",
  REFUND = "refund",
  FEE = "fee",
}

export enum WalletTransactionStatus {
  PENDING = "pending",
  SUCCESS = "success",
  FAILED = "failed",
}

@Entity("wallet_transactions")
export class WalletTransaction extends BaseEntity {
  @Column()
  walletId!: string;

  @Column({ type: "enum", enum: WalletTransactionType })
  type!: WalletTransactionType;

  @Column({ type: "bigint" })
  amount!: number;

  @Column({ type: "bigint" })
  balanceBefore!: number;

  @Column({ type: "bigint" })
  balanceAfter!: number;

  @Column({ nullable: true })
  reference!: string;

  @Column({ type: "enum", enum: WalletTransactionStatus, default: WalletTransactionStatus.PENDING })
  status!: WalletTransactionStatus;

  @Column({ type: "text", nullable: true })
  description!: string;

  @ManyToOne(() => Wallet, { onDelete: "CASCADE" })
  @JoinColumn({ name: "walletId" })
  wallet!: Wallet;
}
