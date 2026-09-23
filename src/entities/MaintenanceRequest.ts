import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";

export enum MaintenanceCategory {
  PLUMBING = "plumbing",
  ELECTRICAL = "electrical",
  STRUCTURAL = "structural",
  APPLIANCE = "appliance",
  PEST_CONTROL = "pest_control",
  HVAC = "hvac",
  SECURITY = "security",
  OTHER = "other",
}

export enum MaintenanceStatus {
  SUBMITTED = "submitted",
  ACKNOWLEDGED = "acknowledged",
  IN_PROGRESS = "in_progress",
  RESOLVED = "resolved",
  CLOSED = "closed",
}

@Entity("maintenance_requests")
export class MaintenanceRequest extends BaseEntity {
  @Column()
  tenantId!: string;

  @Column()
  propertyId!: string;

  @Column({ type: "enum", enum: MaintenanceCategory })
  category!: MaintenanceCategory;

  @Column({ type: "text" })
  description!: string;

  @Column({ type: "jsonb", nullable: true })
  photoUrls!: string[];

  @Column({ type: "enum", enum: MaintenanceStatus, default: MaintenanceStatus.SUBMITTED })
  status!: MaintenanceStatus;

  @ManyToOne(() => User)
  @JoinColumn({ name: "tenantId" })
  tenant!: User;

  @ManyToOne(() => Property)
  @JoinColumn({ name: "propertyId" })
  property!: Property;
}
