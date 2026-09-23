import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";
export declare class WaitlistEntry extends BaseEntity {
    tenantId: string;
    propertyId: string;
    position: number;
    tenant: User;
    property: Property;
}
//# sourceMappingURL=WaitlistEntry.d.ts.map