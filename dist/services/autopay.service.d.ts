import { Autopay, AutopayFrequency } from "../entities/Autopay.ts";
export declare const getAutopayService: (tenantId: string) => Promise<Autopay | null>;
export declare const createAutopayService: (tenantId: string, params: {
    leaseId: string;
    frequency: AutopayFrequency;
    preferredDay: number;
    paymentMethodId: string;
    smsReminders?: boolean;
}) => Promise<Autopay>;
export declare const updateAutopayService: (tenantId: string, params: Partial<Pick<Autopay, "frequency" | "preferredDay" | "paymentMethodId" | "smsReminders">>) => Promise<Autopay | null>;
export declare const cancelAutopayService: (tenantId: string) => Promise<void>;
//# sourceMappingURL=autopay.service.d.ts.map