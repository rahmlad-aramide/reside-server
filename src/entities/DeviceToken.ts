import { Entity, Column, ManyToOne, JoinColumn, Unique } from "typeorm";
import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";

export enum DevicePlatform {
  IOS = "ios",
  ANDROID = "android",
  WEB = "web",
}

@Entity("device_tokens")
@Unique(["userId", "token"])
export class DeviceToken extends BaseEntity {
  @Column()
  userId!: string;

  @Column()
  token!: string;

  @Column({ type: "enum", enum: DevicePlatform })
  platform!: DevicePlatform;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user!: User;
}
