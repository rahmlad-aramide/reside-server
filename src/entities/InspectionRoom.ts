import { Entity, Column, OneToMany } from "typeorm";
import type { InspectionPhoto } from "./InspectionPhoto.ts";
import { BaseEntity } from "./BaseEntity.ts";

export enum InspectionType {
  MOVE_IN = "move_in",
  MOVE_OUT = "move_out",
}

@Entity("inspection_rooms")
export class InspectionRoom extends BaseEntity {
  @Column()
  inspectionId!: string;

  @Column({ type: "enum", enum: InspectionType })
  inspectionType!: InspectionType;

  @Column()
  name!: string;

  @Column({ type: "text", nullable: true })
  notes!: string;

  @Column({ default: false })
  isComplete!: boolean;

  @OneToMany("InspectionPhoto", "room")
  photos!: InspectionPhoto[];
}
