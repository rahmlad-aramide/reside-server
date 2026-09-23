import { BaseEntity } from "./BaseEntity.ts";
import { Property } from "./Property.ts";
export declare class PriceHistory extends BaseEntity {
    propertyId: string;
    oldPrice: number;
    newPrice: number;
    property: Property;
}
//# sourceMappingURL=PriceHistory.d.ts.map