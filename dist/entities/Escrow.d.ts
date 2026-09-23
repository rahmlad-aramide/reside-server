import { BaseEntity } from "./BaseEntity.ts";
import { PurchaseOffer } from "./PurchaseOffer.ts";
import { User } from "./User.ts";
export declare enum EscrowStatus {
    PENDING_DEPOSIT = "pending_deposit",
    FUNDED = "funded",
    CONDITIONS_MET = "conditions_met",
    RELEASED = "released",
    REFUNDED = "refunded",
    DISPUTED = "disputed"
}
export declare class Escrow extends BaseEntity {
    offerId: string;
    buyerId: string;
    sellerId: string;
    amount: number;
    status: EscrowStatus;
    paystackReference: string;
    fundedAt: Date;
    releasedAt: Date;
    offer: PurchaseOffer;
    buyer: User;
    seller: User;
}
//# sourceMappingURL=Escrow.d.ts.map