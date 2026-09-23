var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, Column, ManyToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.js";
import { Lease } from "./Lease.js";
export var MoveOutStatus;
(function (MoveOutStatus) {
    MoveOutStatus["INITIATED"] = "initiated";
    MoveOutStatus["CHECKLIST_PENDING"] = "checklist_pending";
    MoveOutStatus["INSPECTION_SCHEDULED"] = "inspection_scheduled";
    MoveOutStatus["INSPECTION_DONE"] = "inspection_done";
    MoveOutStatus["REFUND_PROCESSING"] = "refund_processing";
    MoveOutStatus["COMPLETED"] = "completed";
})(MoveOutStatus || (MoveOutStatus = {}));
export var MoveOutChecklistItem;
(function (MoveOutChecklistItem) {
    MoveOutChecklistItem["KEYS_RETURNED"] = "keys_returned";
    MoveOutChecklistItem["UTILITIES_CLEARED"] = "utilities_cleared";
    MoveOutChecklistItem["REPAIRS_DONE"] = "repairs_done";
    MoveOutChecklistItem["CLEANING_DONE"] = "cleaning_done";
    MoveOutChecklistItem["BELONGINGS_REMOVED"] = "belongings_removed";
    MoveOutChecklistItem["FORWARDING_ADDRESS"] = "forwarding_address";
    MoveOutChecklistItem["METER_READING"] = "meter_reading";
    MoveOutChecklistItem["INSPECTION_BOOKED"] = "inspection_booked";
})(MoveOutChecklistItem || (MoveOutChecklistItem = {}));
let MoveOutRecord = class MoveOutRecord extends BaseEntity {
    leaseId;
    status;
    landlordNote;
    scheduledInspectionDate;
    refundEstimate;
    lease;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], MoveOutRecord.prototype, "leaseId", void 0);
__decorate([
    Column({ type: "enum", enum: MoveOutStatus, default: MoveOutStatus.INITIATED }),
    __metadata("design:type", String)
], MoveOutRecord.prototype, "status", void 0);
__decorate([
    Column({ type: "text", nullable: true }),
    __metadata("design:type", String)
], MoveOutRecord.prototype, "landlordNote", void 0);
__decorate([
    Column({ type: "timestamp", nullable: true }),
    __metadata("design:type", Date)
], MoveOutRecord.prototype, "scheduledInspectionDate", void 0);
__decorate([
    Column({ type: "bigint", nullable: true }),
    __metadata("design:type", Number)
], MoveOutRecord.prototype, "refundEstimate", void 0);
__decorate([
    ManyToOne(() => Lease, { onDelete: "CASCADE" }),
    JoinColumn({ name: "leaseId" }),
    __metadata("design:type", Lease)
], MoveOutRecord.prototype, "lease", void 0);
MoveOutRecord = __decorate([
    Entity("move_out_records")
], MoveOutRecord);
export { MoveOutRecord };
//# sourceMappingURL=MoveOutRecord.js.map