import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { PurchaseOffer } from "./PurchaseOffer.ts";

export enum ClosingStep {
  OFFER_ACCEPTED = "offer_accepted",
  SURVEY_DONE = "survey_done",
  LEGAL_SEARCH = "legal_search",
  PAYMENT_CONFIRMED = "payment_confirmed",
  TITLE_TRANSFER = "title_transfer",
  KEYS_HANDED = "keys_handed",
}

export enum ClosingStepStatus {
  PENDING = "pending",
  IN_PROGRESS = "in_progress",
  COMPLETED = "completed",
}

@Entity("closing_trackers")
export class ClosingTracker extends BaseEntity {
  @Column()
  offerId!: string;

  @Column({ type: "enum", enum: ClosingStep })
  step!: ClosingStep;

  @Column({ type: "enum", enum: ClosingStepStatus, default: ClosingStepStatus.PENDING })
  status!: ClosingStepStatus;

  @Column({ type: "text", nullable: true })
  notes!: string;

  @Column({ type: "timestamp", nullable: true })
  completedAt!: Date;

  @ManyToOne(() => PurchaseOffer, { onDelete: "CASCADE" })
  @JoinColumn({ name: "offerId" })
  offer!: PurchaseOffer;
}
