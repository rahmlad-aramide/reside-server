import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
export declare enum ReceiptPreference {
    EMAIL = "email",
    SMS = "sms",
    BOTH = "both",
    NONE = "none"
}
export declare class Wallet extends BaseEntity {
    userId: string;
    balance: number;
    totalDeposited: number;
    totalSpent: number;
    autoSaveForRent: boolean;
    interestInvestment: boolean;
    lowBalanceAlertThreshold: number;
    receiptPreference: ReceiptPreference;
    user: User;
}
//# sourceMappingURL=Wallet.d.ts.map