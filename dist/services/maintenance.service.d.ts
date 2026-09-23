import { MaintenanceRequest, MaintenanceCategory, MaintenanceStatus } from "../entities/MaintenanceRequest.ts";
import { UserRole } from "../entities/User.ts";
export declare const createMaintenanceService: (tenantId: string, params: {
    propertyId: string;
    category: MaintenanceCategory;
    description: string;
    photoUrls?: string[] | undefined;
}) => Promise<MaintenanceRequest>;
export declare const listMaintenanceService: (userId: string, role: UserRole, page: number, limit: number) => Promise<{
    data: MaintenanceRequest[];
    total: number;
}>;
export declare const getMaintenanceService: (id: string, userId: string, role: UserRole) => Promise<MaintenanceRequest>;
export declare const patchMaintenanceStatusService: (id: string, userId: string, role: UserRole, status: MaintenanceStatus) => Promise<MaintenanceRequest | null>;
//# sourceMappingURL=maintenance.service.d.ts.map