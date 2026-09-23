import { BaseEntity } from "./BaseEntity.ts";
import { SaleListing } from "./SaleListing.ts";
import { User } from "./User.ts";
export declare enum OfferStatus {
    PENDING = "pending",
    COUNTERED = "countered",
    ACCEPTED = "accepted",
    REJECTED = "rejected",
    WITHDRAWN = "withdrawn"
}
export declare class PurchaseOffer extends BaseEntity {
    saleListingId: string;
    buyerId: string;
    offerAmount: number;
    status: OfferStatus;
    message: string;
    counterAmount: number;
    expiresAt: Date;
    saleListing: SaleListing;
    buyer: User;
}
//# sourceMappingURL=PurchaseOffer.d.ts.map