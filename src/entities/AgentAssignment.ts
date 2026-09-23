import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Application } from "./Application.ts";

@Entity("agent_assignments")
export class AgentAssignment extends BaseEntity {
  @Column()
  agentId!: string;

  @Column()
  applicationId!: string;

  @Column({ type: "timestamp" })
  assignedAt!: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: "agentId" })
  agent!: User;

  @ManyToOne(() => Application)
  @JoinColumn({ name: "applicationId" })
  application!: Application;
}
