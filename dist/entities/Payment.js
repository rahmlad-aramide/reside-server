var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, Column, ManyToOne, JoinColumn, DeleteDateColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.js";
import { User } from "./User.js";
import { Lease } from "./Lease.js";
export var PaymentType;
(function (PaymentType) {
    PaymentType["RENT"] = "rent";
    PaymentType["AGREEMENT_FEE"] = "agreement_fee";
    PaymentType["CAUTION_FEE"] = "caution_fee";
    PaymentType["UTILITY"] = "utility";
    PaymentType["SERVICE"] = "service";
    PaymentType["WALLET_DEPOSIT"] = "wallet_deposit";
    PaymentType["WALLET_WITHDRAWAL"] = "wallet_withdrawal";
})(PaymentType || (PaymentType = {}));
export var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["PENDING"] = "pending";
    PaymentStatus["SUCCESS"] = "success";
    PaymentStatus["FAILED"] = "failed";
    PaymentStatus["REFUNDED"] = "refunded";
})(PaymentStatus || (PaymentStatus = {}));
let Payment = class Payment extends BaseEntity {
    tenantId;
    leaseId;
    type;
    amount;
    status;
    paystackReference;
    idempotencyKey;
    paidAt;
    deletedAt;
    tenant;
    lease;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], Payment.prototype, "tenantId", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Payment.prototype, "leaseId", void 0);
__decorate([
    Column({ type: "enum", enum: PaymentType }),
    __metadata("design:type", String)
], Payment.prototype, "type", void 0);
__decorate([
    Column({ type: "bigint" }),
    __metadata("design:type", Number)
], Payment.prototype, "amount", void 0);
__decorate([
    Column({ type: "enum", enum: PaymentStatus, default: PaymentStatus.PENDING }),
    __metadata("design:type", String)
], Payment.prototype, "status", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Payment.prototype, "paystackReference", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Payment.prototype, "idempotencyKey", void 0);
__decorate([
    Column({ type: "timestamp", nullable: true }),
    __metadata("design:type", Date)
], Payment.prototype, "paidAt", void 0);
__decorate([
    DeleteDateColumn(),
    __metadata("design:type", Date)
], Payment.prototype, "deletedAt", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "tenantId" }),
    __metadata("design:type", User)
], Payment.prototype, "tenant", void 0);
__decorate([
    ManyToOne(() => Lease, { nullable: true }),
    JoinColumn({ name: "leaseId" }),
    __metadata("design:type", Lease)
], Payment.prototype, "lease", void 0);
Payment = __decorate([
    Entity("payments")
], Payment);
export { Payment };
//# sourceMappingURL=Payment.js.map