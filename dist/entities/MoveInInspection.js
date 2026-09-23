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
export var InspectionStatus;
(function (InspectionStatus) {
    InspectionStatus["IN_PROGRESS"] = "in_progress";
    InspectionStatus["COMPLETED"] = "completed";
})(InspectionStatus || (InspectionStatus = {}));
let MoveInInspection = class MoveInInspection extends BaseEntity {
    leaseId;
    status;
    completedAt;
    lease;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], MoveInInspection.prototype, "leaseId", void 0);
__decorate([
    Column({ type: "enum", enum: InspectionStatus, default: InspectionStatus.IN_PROGRESS }),
    __metadata("design:type", String)
], MoveInInspection.prototype, "status", void 0);
__decorate([
    Column({ type: "timestamp", nullable: true }),
    __metadata("design:type", Date)
], MoveInInspection.prototype, "completedAt", void 0);
__decorate([
    ManyToOne(() => Lease, { onDelete: "CASCADE" }),
    JoinColumn({ name: "leaseId" }),
    __metadata("design:type", Lease)
], MoveInInspection.prototype, "lease", void 0);
MoveInInspection = __decorate([
    Entity("move_in_inspections")
], MoveInInspection);
export { MoveInInspection };
//# sourceMappingURL=MoveInInspection.js.map