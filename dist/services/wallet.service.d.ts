import { Wallet, ReceiptPreference } from "../entities/Wallet.ts";
import { WalletTransaction } from "../entities/WalletTransaction.ts";
import { Payment } from "../entities/Payment.ts";
export declare const getOrCreateWallet: (userId: string) => Promise<Wallet>;
export declare const getWalletService: (userId: string) => Promise<Wallet>;
export declare const depositService: (userId: string, params: {
    amount: number;
    idempotencyKey: string;
    callbackUrl?: string | undefined;
}) => Promise<{
    paymentId: string;
    paystackReference: string;
    authorizationUrl?: never;
    accessCode?: never;
} | {
    paymentId: string;
    paystackReference: string;
    authorizationUrl: string;
    accessCode: string;
}>;
export declare const verifyDepositService: (userId: string, reference: string) => Promise<Payment | null>;
export declare const creditWallet: (userId: string, amount: number, reference: string, description: string) => Promise<void>;
export declare const withdrawService: (userId: string, params: {
    amount: number;
    bankAccountId: string;
}) => Promise<void>;
export declare const listWalletTransactionsService: (userId: string, page: number, limit: number) => Promise<{
    data: WalletTransaction[];
    total: number;
}>;
export declare const getWalletSettingsService: (userId: string) => Promise<{
    autoSaveForRent: boolean;
    interestInvestment: boolean;
    lowBalanceAlertThreshold: number;
    receiptPreference: ReceiptPreference;
}>;
export declare const updateWalletSettingsService: (userId: string, data: {
    autoSaveForRent?: boolean | undefined;
    interestInvestment?: boolean | undefined;
    lowBalanceAlertThreshold?: number | undefined;
    receiptPreference?: ReceiptPreference | undefined;
}) => Promise<Wallet>;
//# sourceMappingURL=wallet.service.d.ts.map