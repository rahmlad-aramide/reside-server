import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";

@Entity("community_notices")
export class CommunityNotice extends BaseEntity {
  @Column()
  authorId!: string;

  @Column({ nullable: true })
  propertyId!: string;

  @Column({ type: "varchar", nullable: true })
  category!: string;

  @Column()
  title!: string;

  @Column({ type: "text" })
  content!: string;

  @Column({ type: "timestamp", nullable: true })
  publishedAt!: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: "authorId" })
  author!: User;

  @ManyToOne(() => Property, { nullable: true })
  @JoinColumn({ name: "propertyId" })
  property!: Property;
}
