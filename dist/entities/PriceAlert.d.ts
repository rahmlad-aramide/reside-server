import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";
export declare class PriceAlert extends BaseEntity {
    tenantId: string;
    propertyId: string;
    targetPrice: number;
    isActive: boolean;
    tenant: User;
    property: Property;
}
//# sourceMappingURL=PriceAlert.d.ts.map