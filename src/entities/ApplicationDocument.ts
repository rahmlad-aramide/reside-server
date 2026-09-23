import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { Application } from "./Application.ts";

export enum ApplicationDocumentType {
  GOV_ID = "gov_id",
  INCOME_PROOF = "income_proof",
  HEADSHOT = "headshot",
  EMPLOYER_INFO = "employer_info",
  CONSENT = "consent",
}

@Entity("application_documents")
export class ApplicationDocument extends BaseEntity {
  @Column()
  applicationId!: string;

  @Column({ type: "enum", enum: ApplicationDocumentType })
  type!: ApplicationDocumentType;

  @Column()
  url!: string;

  @Column()
  key!: string;

  @ManyToOne(() => Application, { onDelete: "CASCADE" })
  @JoinColumn({ name: "applicationId" })
  application!: Application;
}
