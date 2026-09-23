import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { UserRole } from "./User.ts";
export declare enum KycStatus {
    DRAFT = "draft",
    SUBMITTED = "submitted",
    UNDER_REVIEW = "under_review",
    APPROVED = "approved",
    REJECTED = "rejected",
    INFO_REQUESTED = "info_requested"
}
export declare class KycApplication extends BaseEntity {
    userId: string;
    role: UserRole;
    currentStep: number;
    status: KycStatus;
    nin: string;
    companyName: string;
    cacNumber: string;
    officeAddress: string;
    numberOfProperties: number;
    propertyDetails: Record<string, unknown>[];
    documents: {
        type: string;
        url: string;
        key: string;
        uploadedAt: Date;
    }[];
    rejectionReason: string;
    adminNote: string;
    submittedAt: Date;
    reviewedAt: Date;
    user: User;
}
//# sourceMappingURL=KycApplication.d.ts.map