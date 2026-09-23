import { Property, PropertyStatus, PropertyPurpose, PropertyType } from "../entities/Property.ts";
import { PropertyPhoto } from "../entities/PropertyPhoto.ts";
import { FloorPlan, FloorPlanType } from "../entities/FloorPlan.ts";
import { PropertyUnit, UnitStatus, UnitType } from "../entities/PropertyUnit.ts";
import { PriceHistory } from "../entities/PriceHistory.ts";
import { UserRole } from "../entities/User.ts";
export interface ListPropertiesOptions {
    page: number;
    limit: number;
    type?: PropertyType | undefined;
    purpose?: PropertyPurpose | undefined;
    state?: string | undefined;
    lga?: string | undefined;
    minPrice?: number | undefined;
    maxPrice?: number | undefined;
    amenities?: string | string[] | undefined;
    sort: string;
    order: "asc" | "desc";
}
export declare const listPropertiesService: (opts: ListPropertiesOptions) => Promise<{
    data: Property[];
    total: number;
}>;
export declare const listFeaturedService: (limit?: number) => Promise<Property[]>;
export declare const listNewService: (limit?: number) => Promise<Property[]>;
export declare const listMyPropertiesService: (landlordId: string, page: number, limit: number) => Promise<{
    data: Property[];
    total: number;
}>;
export declare const getPropertyService: (id: string, requesterId?: string, requesterRole?: UserRole) => Promise<Property>;
export interface CreatePropertyData {
    title: string;
    description?: string;
    type: PropertyType;
    purpose?: PropertyPurpose;
    address: string;
    lga?: string;
    state: string;
    latitude?: number;
    longitude?: number;
    nearestLandmark?: string;
    totalUnits?: number;
    basePrice: number;
    agreementFeePercent?: number;
    cautionFeePercent?: number;
    amenities?: string[];
    walkScore?: number;
    transitScore?: number;
    availableFrom?: Date;
    totalAreaSqm?: number;
}
export declare const createPropertyService: (landlordId: string, data: CreatePropertyData) => Promise<Property>;
export declare const updatePropertyService: (id: string, requesterId: string, requesterRole: UserRole, data: Partial<CreatePropertyData>) => Promise<Property | null>;
export declare const deletePropertyService: (id: string, requesterId: string, requesterRole: UserRole) => Promise<void>;
export declare const patchPropertyStatusService: (id: string, requesterId: string, requesterRole: UserRole, newStatus: PropertyStatus) => Promise<Property | null>;
export declare const featurePropertyService: (id: string) => Promise<Property | null>;
export declare const getPriceHistoryService: (propertyId: string) => Promise<PriceHistory[]>;
export interface AttachPhotoData {
    url: string;
    key: string;
    caption?: string;
    order?: number;
}
export declare const attachPhotosService: (propertyId: string, requesterId: string, requesterRole: UserRole, photos: AttachPhotoData[]) => Promise<PropertyPhoto[]>;
export declare const listPhotosService: (propertyId: string) => Promise<PropertyPhoto[]>;
export declare const deletePhotoService: (propertyId: string, photoId: string, requesterId: string, requesterRole: UserRole) => Promise<void>;
export declare const attachFloorPlanService: (propertyId: string, requesterId: string, requesterRole: UserRole, data: {
    url: string;
    key: string;
    type?: FloorPlanType | undefined;
}) => Promise<FloorPlan[]>;
export declare const deleteFloorPlanService: (propertyId: string, planId: string, requesterId: string, requesterRole: UserRole) => Promise<void>;
export interface CreateUnitData {
    unitName: string;
    floor?: number | undefined;
    type: UnitType;
    rentAmount: number;
    bedroomCount?: number | undefined;
    bathroomCount?: number | undefined;
    isFurnished?: boolean | undefined;
    description?: string | undefined;
}
export declare const listUnitsService: (propertyId: string) => Promise<PropertyUnit[]>;
export declare const getUnitService: (propertyId: string, unitId: string) => Promise<PropertyUnit>;
export declare const createUnitService: (propertyId: string, requesterId: string, data: CreateUnitData) => Promise<PropertyUnit[]>;
export declare const updateUnitService: (propertyId: string, unitId: string, requesterId: string, data: Partial<CreateUnitData & {
    status: UnitStatus;
}>) => Promise<PropertyUnit | null>;
export declare const deleteUnitService: (propertyId: string, unitId: string, requesterId: string) => Promise<void>;
//# sourceMappingURL=property.service.d.ts.map