import { Entity, Column, ManyToOne, JoinColumn, DeleteDateColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Lease } from "./Lease.ts";

export enum PaymentType {
  RENT = "rent",
  AGREEMENT_FEE = "agreement_fee",
  CAUTION_FEE = "caution_fee",
  UTILITY = "utility",
  SERVICE = "service",
  WALLET_DEPOSIT = "wallet_deposit",
  WALLET_WITHDRAWAL = "wallet_withdrawal",
}

export enum PaymentStatus {
  PENDING = "pending",
  SUCCESS = "success",
  FAILED = "failed",
  REFUNDED = "refunded",
}

@Entity("payments")
export class Payment extends BaseEntity {
  @Column()
  tenantId!: string;

  @Column({ nullable: true })
  leaseId!: string;

  @Column({ type: "enum", enum: PaymentType })
  type!: PaymentType;

  @Column({ type: "bigint" })
  amount!: number;

  @Column({ type: "enum", enum: PaymentStatus, default: PaymentStatus.PENDING })
  status!: PaymentStatus;

  @Column({ nullable: true })
  paystackReference!: string;

  @Column({ nullable: true })
  idempotencyKey!: string;

  @Column({ type: "timestamp", nullable: true })
  paidAt!: Date;

  @DeleteDateColumn()
  deletedAt!: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: "tenantId" })
  tenant!: User;

  @ManyToOne(() => Lease, { nullable: true })
  @JoinColumn({ name: "leaseId" })
  lease!: Lease;
}
