import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import type { InspectionRoom } from "./InspectionRoom.ts";

@Entity("inspection_photos")
export class InspectionPhoto extends BaseEntity {
  @Column()
  roomId!: string;

  @Column()
  url!: string;

  @Column()
  key!: string;

  @ManyToOne("InspectionRoom", "photos", { onDelete: "CASCADE" })
  @JoinColumn({ name: "roomId" })
  room!: InspectionRoom;
}
