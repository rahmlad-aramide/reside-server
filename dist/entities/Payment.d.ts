import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Lease } from "./Lease.ts";
export declare enum PaymentType {
    RENT = "rent",
    AGREEMENT_FEE = "agreement_fee",
    CAUTION_FEE = "caution_fee",
    UTILITY = "utility",
    SERVICE = "service",
    WALLET_DEPOSIT = "wallet_deposit",
    WALLET_WITHDRAWAL = "wallet_withdrawal"
}
export declare enum PaymentStatus {
    PENDING = "pending",
    SUCCESS = "success",
    FAILED = "failed",
    REFUNDED = "refunded"
}
export declare class Payment extends BaseEntity {
    tenantId: string;
    leaseId: string;
    type: PaymentType;
    amount: number;
    status: PaymentStatus;
    paystackReference: string;
    idempotencyKey: string;
    paidAt: Date;
    deletedAt: Date;
    tenant: User;
    lease: Lease;
}
//# sourceMappingURL=Payment.d.ts.map