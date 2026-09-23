import { BaseEntity } from "./BaseEntity.ts";
import { Property } from "./Property.ts";
export declare enum ReportCategory {
    NOISE = "noise",
    SAFETY = "safety",
    MAINTENANCE = "maintenance",
    FRAUD = "fraud",
    OTHER = "other"
}
export declare class AnonymousReport extends BaseEntity {
    description: string;
    category: ReportCategory;
    propertyId: string;
    property: Property;
}
//# sourceMappingURL=AnonymousReport.d.ts.map