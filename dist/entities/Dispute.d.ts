import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";
import { Lease } from "./Lease.ts";
export declare enum DisputeStatus {
    OPEN = "open",
    UNDER_REVIEW = "under_review",
    RESOLVED = "resolved",
    CLOSED = "closed"
}
export declare class Dispute extends BaseEntity {
    raisedById: string;
    propertyId: string;
    leaseId: string;
    description: string;
    status: DisputeStatus;
    raisedBy: User;
    property: Property;
    lease: Lease;
}
//# sourceMappingURL=Dispute.d.ts.map