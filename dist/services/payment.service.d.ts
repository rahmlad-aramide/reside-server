import { Payment, PaymentType } from "../entities/Payment.ts";
import { UserRole } from "../entities/User.ts";
export declare const initiatePaymentService: (tenantId: string, params: {
    leaseId?: string | undefined;
    type: PaymentType;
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
export declare const verifyPaymentService: (tenantId: string, reference: string) => Promise<Payment | null>;
export declare const markPaymentSuccess: (reference: string) => Promise<void>;
export declare const listPaymentsService: (userId: string, role: UserRole, page: number, limit: number) => Promise<{
    data: Payment[];
    total: number;
}>;
export declare const getPaymentService: (id: string, userId: string, role: UserRole) => Promise<Payment>;
//# sourceMappingURL=payment.service.d.ts.map