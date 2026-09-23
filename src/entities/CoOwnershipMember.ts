import { Entity, Column, ManyToOne, JoinColumn, Unique } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { CoOwnershipGroup } from "./CoOwnershipGroup.ts";
import { User } from "./User.ts";

export enum MemberStatus {
  INVITED = "invited",
  ACTIVE = "active",
  EXITED = "exited",
}

@Entity("co_ownership_members")
@Unique(["groupId", "userId"])
export class CoOwnershipMember extends BaseEntity {
  @Column()
  groupId!: string;

  @Column()
  userId!: string;

  @Column({ type: "decimal", precision: 5, scale: 2 })
  ownershipPercent!: number;

  @Column({ type: "bigint" })
  contribution!: number;

  @Column({ type: "enum", enum: MemberStatus, default: MemberStatus.INVITED })
  status!: MemberStatus;

  @ManyToOne(() => CoOwnershipGroup, { onDelete: "CASCADE" })
  @JoinColumn({ name: "groupId" })
  group!: CoOwnershipGroup;

  @ManyToOne(() => User)
  @JoinColumn({ name: "userId" })
  user!: User;
}
