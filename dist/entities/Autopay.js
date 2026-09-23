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
import { PaymentMethod } from "./PaymentMethod.js";
export var AutopayFrequency;
(function (AutopayFrequency) {
    AutopayFrequency["MONTHLY"] = "monthly";
    AutopayFrequency["QUARTERLY"] = "quarterly";
    AutopayFrequency["ANNUALLY"] = "annually";
})(AutopayFrequency || (AutopayFrequency = {}));
let Autopay = class Autopay extends BaseEntity {
    tenantId;
    leaseId;
    frequency;
    preferredDay;
    paymentMethodId;
    smsReminders;
    isActive;
    tenant;
    lease;
    paymentMethod;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], Autopay.prototype, "tenantId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Autopay.prototype, "leaseId", void 0);
__decorate([
    Column({ type: "enum", enum: AutopayFrequency, default: AutopayFrequency.MONTHLY }),
    __metadata("design:type", String)
], Autopay.prototype, "frequency", void 0);
__decorate([
    Column({ type: "int" }),
    __metadata("design:type", Number)
], Autopay.prototype, "preferredDay", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Autopay.prototype, "paymentMethodId", void 0);
__decorate([
    Column({ default: true }),
    __metadata("design:type", Boolean)
], Autopay.prototype, "smsReminders", void 0);
__decorate([
    Column({ default: true }),
    __metadata("design:type", Boolean)
], Autopay.prototype, "isActive", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: "CASCADE" }),
    JoinColumn({ name: "tenantId" }),
    __metadata("design:type", User)
], Autopay.prototype, "tenant", void 0);
__decorate([
    ManyToOne(() => Lease),
    JoinColumn({ name: "leaseId" }),
    __metadata("design:type", Lease)
], Autopay.prototype, "lease", void 0);
__decorate([
    ManyToOne(() => PaymentMethod),
    JoinColumn({ name: "paymentMethodId" }),
    __metadata("design:type", PaymentMethod)
], Autopay.prototype, "paymentMethod", void 0);
Autopay = __decorate([
    Entity("autopays")
], Autopay);
export { Autopay };
//# sourceMappingURL=Autopay.js.map