import { BaseEntity } from "./BaseEntity.ts";
import { Property } from "./Property.ts";
export declare enum FloorPlanType {
    TWO_D = "2d",
    THREE_D = "3d"
}
export declare class FloorPlan extends BaseEntity {
    propertyId: string;
    url: string;
    key: string;
    type: FloorPlanType;
    property: Property;
}
//# sourceMappingURL=FloorPlan.d.ts.map