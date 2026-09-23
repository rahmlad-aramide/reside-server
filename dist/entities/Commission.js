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
import { Lease } from "./Lease.js";
export var CommissionStatus;
(function (CommissionStatus) {
    CommissionStatus["PENDING"] = "pending";
    CommissionStatus["PAID"] = "paid";
})(CommissionStatus || (CommissionStatus = {}));
let Commission = class Commission extends BaseEntity {
    agentId;
    leaseId;
    amount;
    status;
    paidAt;
    agent;
    lease;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], Commission.prototype, "agentId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Commission.prototype, "leaseId", void 0);
__decorate([
    Column({ type: "bigint" }),
    __metadata("design:type", Number)
], Commission.prototype, "amount", void 0);
__decorate([
    Column({ type: "enum", enum: CommissionStatus, default: CommissionStatus.PENDING }),
    __metadata("design:type", String)
], Commission.prototype, "status", void 0);
__decorate([
    Column({ type: "timestamp", nullable: true }),
    __metadata("design:type", Date)
], Commission.prototype, "paidAt", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "agentId" }),
    __metadata("design:type", User)
], Commission.prototype, "agent", void 0);
__decorate([
    ManyToOne(() => Lease),
    JoinColumn({ name: "leaseId" }),
    __metadata("design:type", Lease)
], Commission.prototype, "lease", void 0);
Commission = __decorate([
    Entity("commissions")
], Commission);
export { Commission };
//# sourceMappingURL=Commission.js.map