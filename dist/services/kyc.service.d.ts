import { KycApplication } from "../entities/KycApplication.ts";
import { UserRole } from "../entities/User.ts";
export declare const getOrCreateKycService: (userId: string, role: UserRole) => Promise<KycApplication>;
export declare const getKycStatusService: (userId: string) => Promise<KycApplication[]>;
export declare const getKycByIdService: (id: string, userId?: string) => Promise<KycApplication>;
export declare const updatePersonalInfoService: (userId: string, role: UserRole, nin: string) => Promise<KycApplication | null>;
export declare const updateBusinessInfoService: (userId: string, data: {
    companyName: string;
    cacNumber: string;
    officeAddress: string;
    numberOfProperties?: number;
}) => Promise<KycApplication | null>;
export declare const updatePropertyDetailsService: (userId: string, role: UserRole, propertyDetails: Record<string, unknown>[]) => Promise<KycApplication | null>;
export declare const addDocumentService: (userId: string, role: UserRole, document: {
    type: string;
    url: string;
    key: string;
}) => Promise<KycApplication | null>;
export declare const submitKycService: (userId: string, role: UserRole) => Promise<KycApplication | null>;
export declare const adminReviewKycService: (id: string, data: {
    status: "approved" | "rejected" | "info_requested";
    rejectionReason?: string;
    adminNote?: string;
}) => Promise<KycApplication | null>;
export declare const listPendingKycService: (page: number, limit: number) => Promise<{
    items: KycApplication[];
    total: number;
}>;
//# sourceMappingURL=kyc.service.d.ts.map