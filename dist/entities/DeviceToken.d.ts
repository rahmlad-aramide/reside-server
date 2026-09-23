import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
export declare enum DevicePlatform {
    IOS = "ios",
    ANDROID = "android",
    WEB = "web"
}
export declare class DeviceToken extends BaseEntity {
    userId: string;
    token: string;
    platform: DevicePlatform;
    user: User;
}
//# sourceMappingURL=DeviceToken.d.ts.map