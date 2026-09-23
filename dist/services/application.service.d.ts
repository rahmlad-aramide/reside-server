import { Application, ApplicationStatus } from "../entities/Application.ts";
import { ApplicationDocument, ApplicationDocumentType } from "../entities/ApplicationDocument.ts";
import { Lease } from "../entities/Lease.ts";
import { UserRole } from "../entities/User.ts";
export interface CreateApplicationData {
    propertyId: string;
    unitId?: string | undefined;
    moveInDate: Date;
    leaseDurationMonths: number;
    reason?: string | undefined;
}
export declare const createApplicationService: (tenantId: string, data: CreateApplicationData) => Promise<Application[]>;
export declare const listApplicationsService: (userId: string, role: UserRole, page: number, limit: number) => Promise<{
    data: Application[];
    total: number;
}>;
export declare const getApplicationService: (id: string, userId: string, role: UserRole) => Promise<Application>;
export declare const updateApplicationService: (id: string, tenantId: string, data: Partial<Pick<Application, "moveInDate" | "leaseDurationMonths" | "reason">>) => Promise<Application | null>;
export declare const withdrawApplicationService: (id: string, tenantId: string) => Promise<void>;
export declare const patchApplicationStatusService: (id: string, requesterId: string, role: UserRole, newStatus: ApplicationStatus) => Promise<Application | null>;
export interface AddDocumentData {
    type: ApplicationDocumentType;
    url: string;
    key: string;
}
export declare const addDocumentService: (applicationId: string, tenantId: string, data: AddDocumentData) => Promise<ApplicationDocument>;
export declare const listDocumentsService: (applicationId: string, userId: string, role: UserRole) => Promise<ApplicationDocument[]>;
export declare const deleteDocumentService: (applicationId: string, docId: string, tenantId: string) => Promise<void>;
export declare const getLeaseForApplicationService: (applicationId: string, userId: string, role: UserRole) => Promise<Lease>;
export declare const signLeaseService: (applicationId: string, tenantId: string, signedName: string, ipAddress: string, userAgent: string) => Promise<Lease | null>;
//# sourceMappingURL=application.service.d.ts.map