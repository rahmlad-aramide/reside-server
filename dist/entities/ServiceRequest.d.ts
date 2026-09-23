import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
export declare enum ServiceType {
    KEY_REPLACEMENT = "key_replacement",
    PLUMBER = "plumber",
    ELECTRICIAN = "electrician",
    CARPENTER = "carpenter",
    OTHER = "other"
}
export declare enum ServiceStatus {
    PENDING = "pending",
    ASSIGNED = "assigned",
    IN_PROGRESS = "in_progress",
    COMPLETED = "completed",
    CANCELLED = "cancelled"
}
export declare class ServiceRequest extends BaseEntity {
    tenantId: string;
    type: ServiceType;
    description: string;
    status: ServiceStatus;
    tenant: User;
}
//# sourceMappingURL=ServiceRequest.d.ts.map