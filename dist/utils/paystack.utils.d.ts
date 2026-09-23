export interface InitiateTransactionResult {
    authorization_url: string;
    access_code: string;
    reference: string;
}
export declare const initiateTransaction: (params: {
    email: string;
    amount: number;
    reference: string;
    callback_url?: string;
    metadata?: Record<string, unknown>;
}) => Promise<InitiateTransactionResult>;
export interface VerifyTransactionResult {
    status: string;
    reference: string;
    amount: number;
    customer: {
        email: string;
    };
    authorization?: {
        authorization_code: string;
        last4: string;
        bank: string;
    };
}
export declare const verifyTransaction: (reference: string) => Promise<VerifyTransactionResult>;
export interface ResolveAccountResult {
    account_number: string;
    account_name: string;
    bank_id: number;
}
export declare const resolveAccount: (accountNumber: string, bankCode: string) => Promise<ResolveAccountResult>;
export interface CreateRecipientResult {
    recipient_code: string;
}
export declare const createTransferRecipient: (params: {
    type: "nuban";
    name: string;
    account_number: string;
    bank_code: string;
    currency: "NGN";
}) => Promise<CreateRecipientResult>;
export interface InitiateTransferResult {
    transfer_code: string;
    reference: string;
}
export declare const initiateTransfer: (params: {
    source: "balance";
    amount: number;
    recipient: string;
    reference: string;
    reason?: string;
}) => Promise<InitiateTransferResult>;
//# sourceMappingURL=paystack.utils.d.ts.map