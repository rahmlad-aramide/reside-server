import { BaseEntity } from "./BaseEntity.ts";
import { PurchaseOffer } from "./PurchaseOffer.ts";
export declare enum ClosingStep {
    OFFER_ACCEPTED = "offer_accepted",
    SURVEY_DONE = "survey_done",
    LEGAL_SEARCH = "legal_search",
    PAYMENT_CONFIRMED = "payment_confirmed",
    TITLE_TRANSFER = "title_transfer",
    KEYS_HANDED = "keys_handed"
}
export declare enum ClosingStepStatus {
    PENDING = "pending",
    IN_PROGRESS = "in_progress",
    COMPLETED = "completed"
}
export declare class ClosingTracker extends BaseEntity {
    offerId: string;
    step: ClosingStep;
    status: ClosingStepStatus;
    notes: string;
    completedAt: Date;
    offer: PurchaseOffer;
}
//# sourceMappingURL=ClosingTracker.d.ts.map