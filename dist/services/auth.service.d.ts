import { UserRole } from "../entities/User.ts";
interface RegisterInput {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    password: string;
    role?: UserRole;
}
interface TokenPair {
    accessToken: string;
    refreshToken: string;
}
export declare const registerService: (input: RegisterInput) => Promise<{
    accessToken: string;
    refreshToken: string;
    user: {
        id: string;
        email: string;
        phone: string;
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
        createdAt: Date;
        updatedAt: Date;
    };
}>;
export declare const loginService: (email: string, password: string) => Promise<{
    accessToken: string;
    refreshToken: string;
    user: {
        id: string;
        email: string;
        phone: string;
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
        createdAt: Date;
        updatedAt: Date;
    };
}>;
export declare const refreshService: (token: string) => Promise<TokenPair>;
export declare const logoutService: (token: string) => Promise<void>;
export declare const verifyEmailService: (token: string) => Promise<void>;
export declare const forgotPasswordService: (email: string) => Promise<string | undefined>;
export declare const resetPasswordService: (token: string, newPassword: string) => Promise<void>;
export declare const changePasswordService: (userId: string, currentPassword: string, newPassword: string) => Promise<void>;
export {};
//# sourceMappingURL=auth.service.d.ts.map