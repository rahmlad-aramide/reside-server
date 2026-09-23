import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";

@Entity("bank_accounts")
export class BankAccount extends BaseEntity {
  @Column()
  userId!: string;

  @Column()
  accountNumber!: string;

  @Column()
  bankName!: string;

  @Column()
  bankCode!: string;

  @Column()
  accountName!: string;

  @Column({ nullable: true })
  paystackRecipientCode!: string;

  @Column({ default: false })
  isDefault!: boolean;

  @Column({ default: false })
  isVerified!: boolean;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user!: User;
}
