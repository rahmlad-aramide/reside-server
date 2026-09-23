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
import { PurchaseOffer } from "./PurchaseOffer.js";
export var ClosingStep;
(function (ClosingStep) {
    ClosingStep["OFFER_ACCEPTED"] = "offer_accepted";
    ClosingStep["SURVEY_DONE"] = "survey_done";
    ClosingStep["LEGAL_SEARCH"] = "legal_search";
    ClosingStep["PAYMENT_CONFIRMED"] = "payment_confirmed";
    ClosingStep["TITLE_TRANSFER"] = "title_transfer";
    ClosingStep["KEYS_HANDED"] = "keys_handed";
})(ClosingStep || (ClosingStep = {}));
export var ClosingStepStatus;
(function (ClosingStepStatus) {
    ClosingStepStatus["PENDING"] = "pending";
    ClosingStepStatus["IN_PROGRESS"] = "in_progress";
    ClosingStepStatus["COMPLETED"] = "completed";
})(ClosingStepStatus || (ClosingStepStatus = {}));
let ClosingTracker = class ClosingTracker extends BaseEntity {
    offerId;
    step;
    status;
    notes;
    completedAt;
    offer;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], ClosingTracker.prototype, "offerId", void 0);
__decorate([
    Column({ type: "enum", enum: ClosingStep }),
    __metadata("design:type", String)
], ClosingTracker.prototype, "step", void 0);
__decorate([
    Column({ type: "enum", enum: ClosingStepStatus, default: ClosingStepStatus.PENDING }),
    __metadata("design:type", String)
], ClosingTracker.prototype, "status", void 0);
__decorate([
    Column({ type: "text", nullable: true }),
    __metadata("design:type", String)
], ClosingTracker.prototype, "notes", void 0);
__decorate([
    Column({ type: "timestamp", nullable: true }),
    __metadata("design:type", Date)
], ClosingTracker.prototype, "completedAt", void 0);
__decorate([
    ManyToOne(() => PurchaseOffer, { onDelete: "CASCADE" }),
    JoinColumn({ name: "offerId" }),
    __metadata("design:type", PurchaseOffer)
], ClosingTracker.prototype, "offer", void 0);
ClosingTracker = __decorate([
    Entity("closing_trackers")
], ClosingTracker);
export { ClosingTracker };
//# sourceMappingURL=ClosingTracker.js.map