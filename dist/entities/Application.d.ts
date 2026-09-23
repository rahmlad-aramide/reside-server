import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";
import { PropertyUnit } from "./PropertyUnit.ts";
export declare enum ApplicationStatus {
    DRAFT = "draft",
    SUBMITTED = "submitted",
    UNDER_REVIEW = "under_review",
    APPROVED = "approved",
    REJECTED = "rejected",
    WITHDRAWN = "withdrawn"
}
export declare class Application extends BaseEntity {
    tenantId: string;
    propertyId: string;
    unitId: string;
    agentId: string;
    status: ApplicationStatus;
    step: number;
    moveInDate: Date;
    leaseDurationMonths: number;
    reason: string;
    deletedAt: Date;
    tenant: User;
    property: Property;
    unit: PropertyUnit;
    agent: User;
}
//# sourceMappingURL=Application.d.ts.map