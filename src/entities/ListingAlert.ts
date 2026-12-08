import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";

@Entity("listing_alerts")
export class ListingAlert extends BaseEntity {
  @Column()
  userId!: string;

  @Column({ nullable: true })
  state!: string;

  @Column({ nullable: true })
  lga!: string;

  @Column({ type: "bigint", nullable: true })
  minPrice!: number;

  @Column({ type: "bigint", nullable: true })
  maxPrice!: number;

  @Column({ type: "jsonb", nullable: true })
  propertyTypes!: string[];

  @Column({ nullable: true })
  titleType!: string;

  @Column({ type: "jsonb", default: () => `'["email"]'` })
  channels!: string[];

  @Column({ default: true })
  isActive!: boolean;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user!: User;
}
