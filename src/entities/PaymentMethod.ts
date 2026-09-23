import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";

export enum PaymentMethodType {
  CARD = "card",
  BANK_TRANSFER = "bank_transfer",
  USSD = "ussd",
}

@Entity("payment_methods")
export class PaymentMethod extends BaseEntity {
  @Column()
  userId!: string;

  @Column({ type: "enum", enum: PaymentMethodType })
  type!: PaymentMethodType;

  @Column({ nullable: true })
  last4!: string;

  @Column({ nullable: true })
  bankName!: string;

  @Column({ nullable: true, select: false })
  paystackToken!: string;

  @Column({ default: false })
  isDefault!: boolean;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user!: User;
}
