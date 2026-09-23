import { BaseEntity } from "./BaseEntity.ts";
import { Property } from "./Property.ts";
import { User } from "./User.ts";
export declare enum SaleListingStatus {
    DRAFT = "draft",
    ACTIVE = "active",
    UNDER_OFFER = "under_offer",
    SOLD = "sold",
    WITHDRAWN = "withdrawn"
}
export declare class SaleListing extends BaseEntity {
    propertyId: string;
    sellerId: string;
    askingPrice: number;
    status: SaleListingStatus;
    negotiable: boolean;
    legalDocuments: {
        type: string;
        url: string;
        key: string;
    }[];
    sellerNote: string;
    deletedAt: Date;
    property: Property;
    seller: User;
}
//# sourceMappingURL=SaleListing.d.ts.map