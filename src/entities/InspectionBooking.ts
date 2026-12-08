import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { Property } from "./Property.ts";
import { User } from "./User.ts";

export enum InspectionBookingStatus {
  PENDING = "pending",
  CONFIRMED = "confirmed",
  CANCELLED = "cancelled",
  COMPLETED = "completed",
}

@Entity("inspection_bookings")
export class InspectionBooking extends BaseEntity {
  @Column()
  propertyId!: string;

  @Column()
  buyerId!: string;

  @Column({ type: "timestamp" })
  scheduledAt!: Date;

  @Column({ type: "enum", enum: InspectionBookingStatus, default: InspectionBookingStatus.PENDING })
  status!: InspectionBookingStatus;

  @Column({ type: "text", nullable: true })
  notes!: string;

  @Column({ type: "jsonb", nullable: true })
  scope!: string[];

  @Column({ type: "varchar", nullable: true })
  inspector!: string;

  @ManyToOne(() => Property)
  @JoinColumn({ name: "propertyId" })
  property!: Property;

  @ManyToOne(() => User)
  @JoinColumn({ name: "buyerId" })
  buyer!: User;
}
