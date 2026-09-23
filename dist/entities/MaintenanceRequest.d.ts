import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";
export declare enum MaintenanceCategory {
    PLUMBING = "plumbing",
    ELECTRICAL = "electrical",
    STRUCTURAL = "structural",
    APPLIANCE = "appliance",
    PEST_CONTROL = "pest_control",
    HVAC = "hvac",
    SECURITY = "security",
    OTHER = "other"
}
export declare enum MaintenanceStatus {
    SUBMITTED = "submitted",
    ACKNOWLEDGED = "acknowledged",
    IN_PROGRESS = "in_progress",
    RESOLVED = "resolved",
    CLOSED = "closed"
}
export declare class MaintenanceRequest extends BaseEntity {
    tenantId: string;
    propertyId: string;
    category: MaintenanceCategory;
    description: string;
    photoUrls: string[];
    status: MaintenanceStatus;
    tenant: User;
    property: Property;
}
//# sourceMappingURL=MaintenanceRequest.d.ts.map