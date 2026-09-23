import { PaymentMethod } from "../entities/PaymentMethod.ts";
export declare const listPaymentMethodsService: (userId: string) => Promise<PaymentMethod[]>;
export declare const addPaymentMethodService: (userId: string, params: {
    paystackToken: string;
    last4: string;
    bankName?: string | undefined;
}) => Promise<PaymentMethod[]>;
export declare const deletePaymentMethodService: (id: string, userId: string) => Promise<void>;
export declare const setDefaultPaymentMethodService: (id: string, userId: string) => Promise<PaymentMethod | null>;
//# sourceMappingURL=payment-method.service.d.ts.map