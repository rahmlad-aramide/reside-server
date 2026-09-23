import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";
export declare enum AnnouncementAudience {
    ALL_TENANTS = "all_tenants",
    PROPERTY_TENANTS = "property_tenants",
    SPECIFIC_UNIT = "specific_unit"
}
export declare class Announcement extends BaseEntity {
    landlordId: string;
    propertyId: string;
    unitId: string;
    title: string;
    body: string;
    audience: AnnouncementAudience;
    scheduledAt: Date;
    sentAt: Date;
    landlord: User;
    property: Property;
}
//# sourceMappingURL=Announcement.d.ts.map