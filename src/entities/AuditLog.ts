import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";

@Entity("audit_logs")
export class AuditLog extends BaseEntity {
  @Column()
  adminId!: string;

  @Column()
  action!: string;

  @Column()
  targetType!: string;

  @Column()
  targetId!: string;

  @Column({ type: "jsonb", nullable: true })
  meta!: Record<string, unknown>;

  @Column({ type: "timestamp" })
  performedAt!: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: "adminId" })
  admin!: User;
}
