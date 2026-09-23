import { Entity, Column, OneToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";

export enum IncomeRange {
  BELOW_100K = "below_100k",
  FROM_100K_TO_500K = "100k_500k",
  FROM_500K_TO_1M = "500k_1m",
  FROM_1M_TO_5M = "1m_5m",
  ABOVE_5M = "above_5m",
}

@Entity("employment_profiles")
export class EmploymentProfile extends BaseEntity {
  @Column()
  userId!: string;

  @Column({ nullable: true })
  employerName!: string;

  @Column({ nullable: true })
  jobTitle!: string;

  @Column({ type: "enum", enum: IncomeRange, nullable: true })
  incomeRange!: IncomeRange;

  @Column({ nullable: true })
  workAddress!: string;

  @OneToOne(() => User)
  @JoinColumn({ name: "userId" })
  user!: User;
}
