import { Lease, LeaseStatus } from "../entities/Lease.ts";
import { RenewalRequest, RenewalStatus } from "../entities/RenewalRequest.ts";
import { UserRole } from "../entities/User.ts";
export declare const listLeasesService: (userId: string, role: UserRole, page: number, limit: number) => Promise<{
    data: Lease[];
    total: number;
}>;
export declare const getLeaseService: (id: string, userId: string, role: UserRole) => Promise<Lease>;
export declare const patchLeaseStatusService: (id: string, requesterId: string, role: UserRole, newStatus: LeaseStatus) => Promise<Lease | null>;
export declare const createRenewalRequestService: (leaseId: string, tenantId: string, durationMonths: number) => Promise<RenewalRequest>;
export declare const listRenewalRequestsService: (leaseId: string, requesterId: string, role: UserRole) => Promise<RenewalRequest[]>;
export declare const patchRenewalRequestService: (leaseId: string, reqId: string, requesterId: string, role: UserRole, newStatus: RenewalStatus) => Promise<RenewalRequest | null>;
export declare const getPropertyApplicationsService: (propertyId: string, requesterId: string, role: UserRole, page: number, limit: number) => Promise<{
    data: import("../entities/Application.ts").Application[];
    total: number;
}>;
//# sourceMappingURL=lease.service.d.ts.map