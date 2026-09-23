import { BaseEntity } from "./BaseEntity.ts";
import { Lease } from "./Lease.ts";
export declare enum MoveOutStatus {
    INITIATED = "initiated",
    CHECKLIST_PENDING = "checklist_pending",
    INSPECTION_SCHEDULED = "inspection_scheduled",
    INSPECTION_DONE = "inspection_done",
    REFUND_PROCESSING = "refund_processing",
    COMPLETED = "completed"
}
export declare enum MoveOutChecklistItem {
    KEYS_RETURNED = "keys_returned",
    UTILITIES_CLEARED = "utilities_cleared",
    REPAIRS_DONE = "repairs_done",
    CLEANING_DONE = "cleaning_done",
    BELONGINGS_REMOVED = "belongings_removed",
    FORWARDING_ADDRESS = "forwarding_address",
    METER_READING = "meter_reading",
    INSPECTION_BOOKED = "inspection_booked"
}
export declare class MoveOutRecord extends BaseEntity {
    leaseId: string;
    status: MoveOutStatus;
    landlordNote: string;
    scheduledInspectionDate: Date;
    refundEstimate: number;
    lease: Lease;
}
//# sourceMappingURL=MoveOutRecord.d.ts.map