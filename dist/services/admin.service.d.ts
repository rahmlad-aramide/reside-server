import { Property, PropertyStatus } from "../entities/Property.ts";
import { Payment } from "../entities/Payment.ts";
import { Dispute, DisputeStatus } from "../entities/Dispute.ts";
import { AuditLog } from "../entities/AuditLog.ts";
export declare const getAnalyticsService: () => Promise<{
    users: {
        total: number;
        tenants: number;
        landlords: number;
        agents: number;
    };
    properties: {
        total: number;
        published: number;
        pendingReview: number;
    };
    applications: {
        total: number;
    };
    leases: {
        total: number;
        active: number;
    };
    payments: {
        total: number;
        successful: number;
        totalRevenue: string;
    };
}>;
export declare const listAdminPropertiesService: (page: number, limit: number) => Promise<{
    data: Property[];
    total: number;
}>;
export declare const moderatePropertyService: (adminId: string, propertyId: string, status: PropertyStatus, note?: string) => Promise<Property | null>;
export declare const listDisputesService: (page: number, limit: number) => Promise<{
    data: Dispute[];
    total: number;
}>;
export declare const createDisputeService: (adminId: string, params: {
    raisedById: string;
    propertyId: string;
    leaseId?: string | undefined;
    description: string;
}) => Promise<Dispute>;
export declare const getDisputeService: (id: string) => Promise<Dispute>;
export declare const patchDisputeStatusService: (adminId: string, id: string, status: DisputeStatus) => Promise<Dispute | null>;
export declare const refundPaymentService: (adminId: string, paymentId: string) => Promise<Payment | null>;
export declare const listAuditLogsService: (page: number, limit: number) => Promise<{
    data: AuditLog[];
    total: number;
}>;
//# sourceMappingURL=admin.service.d.ts.map