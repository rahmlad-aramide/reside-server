import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
export declare class BankAccount extends BaseEntity {
    userId: string;
    accountNumber: string;
    bankName: string;
    bankCode: string;
    accountName: string;
    paystackRecipientCode: string;
    isDefault: boolean;
    isVerified: boolean;
    user: User;
}
//# sourceMappingURL=BankAccount.d.ts.map