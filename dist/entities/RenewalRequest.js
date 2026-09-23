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
import { User } from "./User.js";
export var RenewalStatus;
(function (RenewalStatus) {
    RenewalStatus["PENDING"] = "pending";
    RenewalStatus["APPROVED"] = "approved";
    RenewalStatus["REJECTED"] = "rejected";
})(RenewalStatus || (RenewalStatus = {}));
let RenewalRequest = class RenewalRequest extends BaseEntity {
    leaseId;
    tenantId;
    durationMonths;
    status;
    lease;
    tenant;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], RenewalRequest.prototype, "leaseId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], RenewalRequest.prototype, "tenantId", void 0);
__decorate([
    Column({ type: "int" }),
    __metadata("design:type", Number)
], RenewalRequest.prototype, "durationMonths", void 0);
__decorate([
    Column({ type: "enum", enum: RenewalStatus, default: RenewalStatus.PENDING }),
    __metadata("design:type", String)
], RenewalRequest.prototype, "status", void 0);
__decorate([
    ManyToOne(() => Lease, { onDelete: "CASCADE" }),
    JoinColumn({ name: "leaseId" }),
    __metadata("design:type", Lease)
], RenewalRequest.prototype, "lease", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "tenantId" }),
    __metadata("design:type", User)
], RenewalRequest.prototype, "tenant", void 0);
RenewalRequest = __decorate([
    Entity("renewal_requests")
], RenewalRequest);
export { RenewalRequest };
//# sourceMappingURL=RenewalRequest.js.map