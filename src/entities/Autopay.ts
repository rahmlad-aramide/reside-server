import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Lease } from "./Lease.ts";
import { PaymentMethod } from "./PaymentMethod.ts";

export enum AutopayFrequency {
  MONTHLY = "monthly",
  QUARTERLY = "quarterly",
  ANNUALLY = "annually",
}

@Entity("autopays")
export class Autopay extends BaseEntity {
  @Column()
  tenantId!: string;

  @Column()
  leaseId!: string;

  @Column({ type: "enum", enum: AutopayFrequency, default: AutopayFrequency.MONTHLY })
  frequency!: AutopayFrequency;

  @Column({ type: "int" })
  preferredDay!: number;

  @Column()
  paymentMethodId!: string;

  @Column({ default: true })
  smsReminders!: boolean;

  @Column({ default: true })
  isActive!: boolean;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "tenantId" })
  tenant!: User;

  @ManyToOne(() => Lease)
  @JoinColumn({ name: "leaseId" })
  lease!: Lease;

  @ManyToOne(() => PaymentMethod)
  @JoinColumn({ name: "paymentMethodId" })
  paymentMethod!: PaymentMethod;
}
