import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { Escrow } from "./Escrow.ts";

@Entity("escrow_conditions")
export class EscrowCondition extends BaseEntity {
  @Column()
  escrowId!: string;

  @Column()
  description!: string;

  @Column({ default: false })
  isMet!: boolean;

  @Column({ type: "timestamp", nullable: true })
  metAt!: Date;

  @ManyToOne(() => Escrow, { onDelete: "CASCADE" })
  @JoinColumn({ name: "escrowId" })
  escrow!: Escrow;
}
