import { MoveInInspection } from "../entities/MoveInInspection.ts";
import { MoveOutRecord, MoveOutStatus, MoveOutChecklistItem } from "../entities/MoveOutRecord.ts";
import { MoveOutChecklist } from "../entities/MoveOutChecklist.ts";
import { InspectionRoom } from "../entities/InspectionRoom.ts";
import { InspectionPhoto } from "../entities/InspectionPhoto.ts";
import { Lease } from "../entities/Lease.ts";
import { UserRole } from "../entities/User.ts";
export declare const getMoveInService: (leaseId: string, userId: string, role: UserRole) => Promise<MoveInInspection>;
export declare const createMoveInService: (leaseId: string, tenantId: string) => Promise<MoveInInspection>;
export declare const getMoveInRoomsService: (leaseId: string, userId: string, role: UserRole) => Promise<InspectionRoom[]>;
export declare const createMoveInRoomService: (leaseId: string, tenantId: string, name: string) => Promise<InspectionRoom>;
export declare const updateMoveInRoomService: (leaseId: string, roomId: string, tenantId: string, data: {
    notes?: string | undefined;
    isComplete?: boolean | undefined;
}) => Promise<InspectionRoom | null>;
export declare const addMoveInRoomPhotoService: (leaseId: string, roomId: string, tenantId: string, data: {
    url: string;
    key: string;
}) => Promise<InspectionPhoto>;
export declare const deleteMoveInRoomPhotoService: (leaseId: string, roomId: string, photoId: string, tenantId: string) => Promise<void>;
export declare const getMoveOutService: (leaseId: string, userId: string, role: UserRole) => Promise<{
    checklist: MoveOutChecklist[];
    leaseId: string;
    status: MoveOutStatus;
    landlordNote: string;
    scheduledInspectionDate: Date;
    refundEstimate: number;
    lease: Lease;
    id: string;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const createMoveOutService: (leaseId: string, tenantId: string) => Promise<MoveOutRecord>;
export declare const patchChecklistItemService: (leaseId: string, itemEnum: MoveOutChecklistItem, tenantId: string) => Promise<MoveOutChecklist | null>;
export declare const getMoveOutRoomsService: (leaseId: string, userId: string, role: UserRole) => Promise<InspectionRoom[]>;
export declare const updateMoveOutRoomService: (leaseId: string, roomId: string, tenantId: string, data: {
    notes?: string | undefined;
    isComplete?: boolean | undefined;
}) => Promise<InspectionRoom | null>;
export declare const addMoveOutRoomPhotoService: (leaseId: string, roomId: string, tenantId: string, data: {
    url: string;
    key: string;
}) => Promise<InspectionPhoto>;
export declare const scheduleInspectionService: (leaseId: string, tenantId: string, date: Date) => Promise<MoveOutRecord | null>;
export declare const getRefundEstimateService: (leaseId: string, userId: string, role: UserRole) => Promise<{
    refundEstimate: number;
    note: string;
}>;
export declare const addMoveOutNoteService: (leaseId: string, tenantId: string, note: string) => Promise<MoveOutRecord | null>;
//# sourceMappingURL=inspection.service.d.ts.map