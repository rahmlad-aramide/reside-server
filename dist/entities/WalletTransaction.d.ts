import { BaseEntity } from "./BaseEntity.ts";
import { Wallet } from "./Wallet.ts";
export declare enum WalletTransactionType {
    DEPOSIT = "deposit",
    WITHDRAWAL = "withdrawal",
    RENT_PAYMENT = "rent_payment",
    REFUND = "refund",
    FEE = "fee"
}
export declare enum WalletTransactionStatus {
    PENDING = "pending",
    SUCCESS = "success",
    FAILED = "failed"
}
export declare class WalletTransaction extends BaseEntity {
    walletId: string;
    type: WalletTransactionType;
    amount: number;
    balanceBefore: number;
    balanceAfter: number;
    reference: string;
    status: WalletTransactionStatus;
    description: string;
    wallet: Wallet;
}
//# sourceMappingURL=WalletTransaction.d.ts.map