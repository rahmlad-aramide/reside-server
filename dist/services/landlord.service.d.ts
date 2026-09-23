import { Lease } from "../entities/Lease.ts";
import { Payment } from "../entities/Payment.ts";
export declare const getLandlordDashboardService: (landlordId: string) => Promise<{
    totalListings: number;
    publishedListings: number;
    activeLeases: number;
    activeTenants: number;
    totalRentCollected: string;
}>;
export declare const getLandlordTenantsService: (landlordId: string, page: number, limit: number) => Promise<{
    data: Lease[];
    total: number;
}>;
export declare const getTenantPaymentsForLandlordService: (landlordId: string, tenantId: string, page: number, limit: number) => Promise<{
    data: Payment[];
    total: number;
}>;
export declare const getLandlordPayoutsService: (landlordId: string, page: number, limit: number) => Promise<{
    data: Payment[];
    total: number;
}>;
//# sourceMappingURL=landlord.service.d.ts.map