import { BaseEntity } from "./BaseEntity.ts";
import { Lease } from "./Lease.ts";
import { User } from "./User.ts";
export declare class LeaseSignature extends BaseEntity {
    leaseId: string;
    tenantId: string;
    signedName: string;
    ipAddress: string;
    userAgent: string;
    signedAt: Date;
    lease: Lease;
    tenant: User;
}
//# sourceMappingURL=LeaseSignature.d.ts.map