import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
export declare enum PaymentMethodType {
    CARD = "card",
    BANK_TRANSFER = "bank_transfer",
    USSD = "ussd"
}
export declare class PaymentMethod extends BaseEntity {
    userId: string;
    type: PaymentMethodType;
    last4: string;
    bankName: string;
    paystackToken: string;
    isDefault: boolean;
    user: User;
}
//# sourceMappingURL=PaymentMethod.d.ts.map