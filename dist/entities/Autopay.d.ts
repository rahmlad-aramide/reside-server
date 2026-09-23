import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Lease } from "./Lease.ts";
import { PaymentMethod } from "./PaymentMethod.ts";
export declare enum AutopayFrequency {
    MONTHLY = "monthly",
    QUARTERLY = "quarterly",
    ANNUALLY = "annually"
}
export declare class Autopay extends BaseEntity {
    tenantId: string;
    leaseId: string;
    frequency: AutopayFrequency;
    preferredDay: number;
    paymentMethodId: string;
    smsReminders: boolean;
    isActive: boolean;
    tenant: User;
    lease: Lease;
    paymentMethod: PaymentMethod;
}
//# sourceMappingURL=Autopay.d.ts.map