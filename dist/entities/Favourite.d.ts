import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";
export declare class Favourite extends BaseEntity {
    tenantId: string;
    propertyId: string;
    tenant: User;
    property: Property;
}
//# sourceMappingURL=Favourite.d.ts.map