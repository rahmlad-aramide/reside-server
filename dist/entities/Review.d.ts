import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Property } from "./Property.ts";
export declare class Review extends BaseEntity {
    tenantId: string;
    propertyId: string;
    rating: number;
    content: string;
    isVerified: boolean;
    tenant: User;
    property: Property;
}
//# sourceMappingURL=Review.d.ts.map