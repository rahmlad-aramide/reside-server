import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
export declare class RefreshToken extends BaseEntity {
    userId: string;
    token: string;
    expiresAt: Date;
    revokedAt: Date;
    user: User;
}
//# sourceMappingURL=RefreshToken.d.ts.map