import { Entity, Column, DeleteDateColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";

export enum UserRole {
  TENANT = "tenant",
  LANDLORD = "landlord",
  AGENT = "agent",
  ADMIN = "admin",
}

@Entity("users")
export class User extends BaseEntity {
  @Column({ unique: true })
  email!: string;

  @Column({ nullable: true })
  phone!: string;

  @Column({ nullable: true, select: false })
  passwordHash!: string;

  @Column()
  firstName!: string;

  @Column()
  lastName!: string;

  @Column({ type: "enum", enum: UserRole, default: UserRole.TENANT })
  role!: UserRole;

  @Column({ default: false })
  isEmailVerified!: boolean;

  @Column({ default: false })
  isPhoneVerified!: boolean;

  @Column({ default: false })
  isVerifiedByAdmin!: boolean;

  @Column({ default: false })
  isBanned!: boolean;

  @Column({ nullable: true })
  avatarUrl!: string;

  @Column({ type: "jsonb", nullable: true })
  emergencyContact!: { name?: string; phone?: string; relationship?: string } | null;

  @Column({ type: "text", nullable: true })
  bio!: string;

  @Column({ nullable: true })
  oauthProvider!: string;

  @Column({ nullable: true })
  oauthProviderId!: string;

  @Column({ nullable: true, select: false })
  emailVerificationToken!: string;

  @Column({ nullable: true, select: false })
  passwordResetToken!: string;

  @Column({ type: "timestamp", nullable: true, select: false })
  passwordResetExpiresAt!: Date;

  @DeleteDateColumn()
  deletedAt!: Date;
}
