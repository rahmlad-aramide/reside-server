import { BaseEntity } from "./BaseEntity.ts";
import { Property } from "./Property.ts";
export declare enum CoOwnershipStatus {
    FORMING = "forming",
    ACTIVE = "active",
    DISSOLVED = "dissolved"
}
export declare class CoOwnershipGroup extends BaseEntity {
    propertyId: string;
    name: string;
    maxMembers: number;
    totalPrice: number;
    status: CoOwnershipStatus;
    property: Property;
}
//# sourceMappingURL=CoOwnershipGroup.d.ts.map