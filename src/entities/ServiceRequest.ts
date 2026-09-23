import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";

export enum ServiceType {
  KEY_REPLACEMENT = "key_replacement",
  PLUMBER = "plumber",
  ELECTRICIAN = "electrician",
  CARPENTER = "carpenter",
  OTHER = "other",
}

export enum ServiceStatus {
  PENDING = "pending",
  ASSIGNED = "assigned",
  IN_PROGRESS = "in_progress",
  COMPLETED = "completed",
  CANCELLED = "cancelled",
}

@Entity("service_requests")
export class ServiceRequest extends BaseEntity {
  @Column()
  tenantId!: string;

  @Column({ type: "enum", enum: ServiceType })
  type!: ServiceType;

  @Column({ type: "text" })
  description!: string;

  @Column({ type: "enum", enum: ServiceStatus, default: ServiceStatus.PENDING })
  status!: ServiceStatus;

  @ManyToOne(() => User)
  @JoinColumn({ name: "tenantId" })
  tenant!: User;
}
