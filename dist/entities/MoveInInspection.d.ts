import { BaseEntity } from "./BaseEntity.ts";
import { Lease } from "./Lease.ts";
export declare enum InspectionStatus {
    IN_PROGRESS = "in_progress",
    COMPLETED = "completed"
}
export declare class MoveInInspection extends BaseEntity {
    leaseId: string;
    status: InspectionStatus;
    completedAt: Date;
    lease: Lease;
}
//# sourceMappingURL=MoveInInspection.d.ts.map