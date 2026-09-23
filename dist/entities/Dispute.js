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
import { User } from "./User.js";
import { Property } from "./Property.js";
import { Lease } from "./Lease.js";
export var DisputeStatus;
(function (DisputeStatus) {
    DisputeStatus["OPEN"] = "open";
    DisputeStatus["UNDER_REVIEW"] = "under_review";
    DisputeStatus["RESOLVED"] = "resolved";
    DisputeStatus["CLOSED"] = "closed";
})(DisputeStatus || (DisputeStatus = {}));
let Dispute = class Dispute extends BaseEntity {
    raisedById;
    propertyId;
    leaseId;
    description;
    status;
    raisedBy;
    property;
    lease;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], Dispute.prototype, "raisedById", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Dispute.prototype, "propertyId", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Dispute.prototype, "leaseId", void 0);
__decorate([
    Column({ type: "text" }),
    __metadata("design:type", String)
], Dispute.prototype, "description", void 0);
__decorate([
    Column({ type: "enum", enum: DisputeStatus, default: DisputeStatus.OPEN }),
    __metadata("design:type", String)
], Dispute.prototype, "status", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "raisedById" }),
    __metadata("design:type", User)
], Dispute.prototype, "raisedBy", void 0);
__decorate([
    ManyToOne(() => Property),
    JoinColumn({ name: "propertyId" }),
    __metadata("design:type", Property)
], Dispute.prototype, "property", void 0);
__decorate([
    ManyToOne(() => Lease, { nullable: true }),
    JoinColumn({ name: "leaseId" }),
    __metadata("design:type", Lease)
], Dispute.prototype, "lease", void 0);
Dispute = __decorate([
    Entity("disputes")
], Dispute);
export { Dispute };
//# sourceMappingURL=Dispute.js.map