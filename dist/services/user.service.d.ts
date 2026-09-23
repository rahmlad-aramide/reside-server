import { User, UserRole } from "../entities/User.ts";
import { EmploymentProfile } from "../entities/EmploymentProfile.ts";
export declare const getProfileService: (id: string) => Promise<User>;
export declare const updateProfileService: (id: string, data: Partial<Pick<User, "firstName" | "lastName" | "phone" | "bio" | "avatarUrl">>) => Promise<User | null>;
export declare const deleteAccountService: (id: string) => Promise<void>;
export declare const getEmploymentService: (userId: string) => Promise<EmploymentProfile | null>;
export declare const upsertEmploymentService: (userId: string, data: Partial<EmploymentProfile>) => Promise<EmploymentProfile | null>;
export declare const getPublicProfileService: (id: string) => Promise<User | null>;
export declare const listUsersService: (page: number, limit: number, role?: UserRole) => Promise<{
    data: User[];
    total: number;
}>;
export declare const banUserService: (id: string, ban: boolean) => Promise<void>;
export declare const verifyUserService: (id: string) => Promise<void>;
export declare const adminUpdateUserService: (id: string, data: Partial<User>) => Promise<User | null>;
export declare const adminDeleteUserService: (id: string) => Promise<void>;
//# sourceMappingURL=user.service.d.ts.map