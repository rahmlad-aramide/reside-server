import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";

export enum AnnouncementAudience {
  ALL_TENANTS = "all_tenants",
  PROPERTY_TENANTS = "property_tenants",
  SPECIFIC_UNIT = "specific_unit",
}

@Entity("announcements")
export class Announcement extends BaseEntity {
  @Column()
  landlordId!: string;

  @Column({ nullable: true })
  propertyId!: string;

  @Column({ nullable: true })
  unitId!: string;

  @Column()
  title!: string;

  @Column({ type: "text" })
  body!: string;

  @Column({ type: "enum", enum: AnnouncementAudience, default: AnnouncementAudience.PROPERTY_TENANTS })
  audience!: AnnouncementAudience;

  @Column({ type: "timestamp", nullable: true })
  scheduledAt!: Date;

  @Column({ type: "timestamp", nullable: true })
  sentAt!: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: "landlordId" })
  landlord!: User;

  @ManyToOne(() => Property, { nullable: true })
  @JoinColumn({ name: "propertyId" })
  property!: Property;
}
