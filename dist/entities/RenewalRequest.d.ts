import { BaseEntity } from "./BaseEntity.ts";
import { Lease } from "./Lease.ts";
import { User } from "./User.ts";
export declare enum RenewalStatus {
    PENDING = "pending",
    APPROVED = "approved",
    REJECTED = "rejected"
}
export declare class RenewalRequest extends BaseEntity {
    leaseId: string;
    tenantId: string;
    durationMonths: number;
    status: RenewalStatus;
    lease: Lease;
    tenant: User;
}
//# sourceMappingURL=RenewalRequest.d.ts.map