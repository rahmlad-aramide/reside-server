import { BaseEntity } from "./BaseEntity.ts";
export declare enum UserRole {
    TENANT = "tenant",
    LANDLORD = "landlord",
    AGENT = "agent",
    ADMIN = "admin"
}
export declare class User extends BaseEntity {
    email: string;
    phone: string;
    passwordHash: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    isEmailVerified: boolean;
    isPhoneVerified: boolean;
    isVerifiedByAdmin: boolean;
    isBanned: boolean;
    avatarUrl: string;
    bio: string;
    oauthProvider: string;
    oauthProviderId: string;
    emailVerificationToken: string;
    passwordResetToken: string;
    passwordResetExpiresAt: Date;
    deletedAt: Date;
}
//# sourceMappingURL=User.d.ts.map