import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { UserRole } from "./User.ts";

export enum KycStatus {
  DRAFT = "draft",
  SUBMITTED = "submitted",
  UNDER_REVIEW = "under_review",
  APPROVED = "approved",
  REJECTED = "rejected",
  INFO_REQUESTED = "info_requested",
}

@Entity("kyc_applications")
export class KycApplication extends BaseEntity {
  @Column()
  userId!: string;

  @Column({ type: "enum", enum: UserRole })
  role!: UserRole;

  @Column({ type: "int", default: 1 })
  currentStep!: number;

  @Column({ type: "enum", enum: KycStatus, default: KycStatus.DRAFT })
  status!: KycStatus;

  // Personal info
  @Column({ nullable: true })
  nin!: string;

  // Business info (agent)
  @Column({ nullable: true })
  companyName!: string;

  @Column({ nullable: true })
  cacNumber!: string;

  @Column({ nullable: true })
  officeAddress!: string;

  @Column({ type: "int", nullable: true })
  numberOfProperties!: number;

  // Property details (landlord / seller)
  @Column({ type: "jsonb", nullable: true })
  propertyDetails!: Record<string, unknown>[];

  // Documents
  @Column({ type: "jsonb", nullable: true })
  documents!: {
    type: string;
    url: string;
    key: string;
    uploadedAt: Date;
  }[];

  @Column({ type: "text", nullable: true })
  rejectionReason!: string;

  @Column({ type: "text", nullable: true })
  adminNote!: string;

  @Column({ type: "timestamp", nullable: true })
  submittedAt!: Date;

  @Column({ type: "timestamp", nullable: true })
  reviewedAt!: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: "userId" })
  user!: User;
}
