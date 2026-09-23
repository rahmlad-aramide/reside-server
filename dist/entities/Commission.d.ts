import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Lease } from "./Lease.ts";
export declare enum CommissionStatus {
    PENDING = "pending",
    PAID = "paid"
}
export declare class Commission extends BaseEntity {
    agentId: string;
    leaseId: string;
    amount: number;
    status: CommissionStatus;
    paidAt: Date;
    agent: User;
    lease: Lease;
}
//# sourceMappingURL=Commission.d.ts.map