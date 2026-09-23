import { BaseEntity } from "./BaseEntity.ts";
import { Property } from "./Property.ts";
export declare enum UnitType {
    MINI_FLAT = "mini_flat",
    STUDIO = "studio",
    ONE_BED = "1_bed",
    TWO_BED = "2_bed",
    THREE_BED = "3_bed",
    FOUR_BED = "4_bed",
    FIVE_BED_PLUS = "5_bed_plus",
    DUPLEX = "duplex",
    PENTHOUSE = "penthouse",
    COMMERCIAL = "commercial"
}
export declare enum UnitStatus {
    AVAILABLE = "available",
    OCCUPIED = "occupied",
    MAINTENANCE = "maintenance",
    RESERVED = "reserved"
}
export declare class PropertyUnit extends BaseEntity {
    propertyId: string;
    unitName: string;
    floor: number;
    type: UnitType;
    rentAmount: number;
    status: UnitStatus;
    bedroomCount: number;
    bathroomCount: number;
    isFurnished: boolean;
    description: string;
    property: Property;
}
//# sourceMappingURL=PropertyUnit.d.ts.map