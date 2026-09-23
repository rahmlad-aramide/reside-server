import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
export declare enum PropertyType {
    APARTMENT = "apartment",
    DUPLEX = "duplex",
    BUNGALOW = "bungalow",
    STUDIO = "studio",
    COMMERCIAL = "commercial",
    LAND = "land",
    STOREY_BUILDING = "storey_building",
    TERRACE = "terrace",
    SEMI_DETACHED = "semi_detached",
    DETACHED = "detached",
    PENTHOUSE = "penthouse"
}
export declare enum PropertyStatus {
    DRAFT = "draft",
    PENDING_REVIEW = "pending_review",
    PUBLISHED = "published",
    RENTED = "rented",
    FOR_SALE = "for_sale",
    SOLD = "sold",
    ARCHIVED = "archived"
}
export declare enum PropertyPurpose {
    RENT = "rent",
    SALE = "sale",
    BOTH = "both"
}
export declare class Property extends BaseEntity {
    landlordId: string;
    title: string;
    description: string;
    type: PropertyType;
    status: PropertyStatus;
    purpose: PropertyPurpose;
    address: string;
    lga: string;
    state: string;
    latitude: number;
    longitude: number;
    nearestLandmark: string;
    totalUnits: number;
    availableUnits: number;
    basePrice: number;
    agreementFeePercent: number;
    cautionFeePercent: number;
    amenities: string[];
    isFeatured: boolean;
    walkScore: number;
    transitScore: number;
    availableFrom: Date;
    totalAreaSqm: number;
    deletedAt: Date;
    landlord: User;
}
//# sourceMappingURL=Property.d.ts.map