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
import { MoveOutRecord, MoveOutChecklistItem } from "./MoveOutRecord.js";
let MoveOutChecklist = class MoveOutChecklist extends BaseEntity {
    moveOutRecordId;
    item;
    isCompleted;
    completedAt;
    moveOutRecord;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], MoveOutChecklist.prototype, "moveOutRecordId", void 0);
__decorate([
    Column({ type: "enum", enum: MoveOutChecklistItem }),
    __metadata("design:type", String)
], MoveOutChecklist.prototype, "item", void 0);
__decorate([
    Column({ default: false }),
    __metadata("design:type", Boolean)
], MoveOutChecklist.prototype, "isCompleted", void 0);
__decorate([
    Column({ type: "timestamp", nullable: true }),
    __metadata("design:type", Date)
], MoveOutChecklist.prototype, "completedAt", void 0);
__decorate([
    ManyToOne(() => MoveOutRecord, { onDelete: "CASCADE" }),
    JoinColumn({ name: "moveOutRecordId" }),
    __metadata("design:type", MoveOutRecord)
], MoveOutChecklist.prototype, "moveOutRecord", void 0);
MoveOutChecklist = __decorate([
    Entity("move_out_checklists")
], MoveOutChecklist);
export { MoveOutChecklist };
//# sourceMappingURL=MoveOutChecklist.js.map