import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";
import { PropertyUnit } from "./PropertyUnit.ts";
import { Application } from "./Application.ts";
export declare enum LeaseStatus {
    PENDING_SIGNATURE = "pending_signature",
    ACTIVE = "active",
    EXPIRED = "expired",
    TERMINATED = "terminated",
    RENEWED = "renewed"
}
export declare class Lease extends BaseEntity {
    applicationId: string;
    tenantId: string;
    propertyId: string;
    unitId: string;
    landlordId: string;
    status: LeaseStatus;
    startDate: Date;
    endDate: Date;
    monthlyRent: number;
    agreementFee: number;
    cautionFee: number;
    deletedAt: Date;
    application: Application;
    tenant: User;
    property: Property;
    unit: PropertyUnit;
    landlord: User;
}
//# sourceMappingURL=Lease.d.ts.map