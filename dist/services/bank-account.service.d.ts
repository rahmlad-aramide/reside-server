import { BankAccount } from "../entities/BankAccount.ts";
export declare const listBankAccountsService: (userId: string) => Promise<BankAccount[]>;
export declare const addBankAccountService: (userId: string, params: {
    accountNumber: string;
    bankCode: string;
}) => Promise<BankAccount[]>;
export declare const deleteBankAccountService: (id: string, userId: string) => Promise<void>;
export declare const setDefaultBankAccountService: (id: string, userId: string) => Promise<BankAccount | null>;
//# sourceMappingURL=bank-account.service.d.ts.map