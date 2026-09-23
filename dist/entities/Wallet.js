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
export var ReceiptPreference;
(function (ReceiptPreference) {
    ReceiptPreference["EMAIL"] = "email";
    ReceiptPreference["SMS"] = "sms";
    ReceiptPreference["BOTH"] = "both";
    ReceiptPreference["NONE"] = "none";
})(ReceiptPreference || (ReceiptPreference = {}));
let Wallet = class Wallet extends BaseEntity {
    userId;
    balance;
    totalDeposited;
    totalSpent;
    autoSaveForRent;
    interestInvestment;
    lowBalanceAlertThreshold;
    receiptPreference;
    user;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], Wallet.prototype, "userId", void 0);
__decorate([
    Column({ type: "bigint", default: 0 }),
    __metadata("design:type", Number)
], Wallet.prototype, "balance", void 0);
__decorate([
    Column({ type: "bigint", default: 0 }),
    __metadata("design:type", Number)
], Wallet.prototype, "totalDeposited", void 0);
__decorate([
    Column({ type: "bigint", default: 0 }),
    __metadata("design:type", Number)
], Wallet.prototype, "totalSpent", void 0);
__decorate([
    Column({ default: false }),
    __metadata("design:type", Boolean)
], Wallet.prototype, "autoSaveForRent", void 0);
__decorate([
    Column({ default: false }),
    __metadata("design:type", Boolean)
], Wallet.prototype, "interestInvestment", void 0);
__decorate([
    Column({ type: "bigint", default: 0 }),
    __metadata("design:type", Number)
], Wallet.prototype, "lowBalanceAlertThreshold", void 0);
__decorate([
    Column({ type: "enum", enum: ReceiptPreference, default: ReceiptPreference.EMAIL }),
    __metadata("design:type", String)
], Wallet.prototype, "receiptPreference", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: "CASCADE" }),
    JoinColumn({ name: "userId" }),
    __metadata("design:type", User)
], Wallet.prototype, "user", void 0);
Wallet = __decorate([
    Entity("wallets")
], Wallet);
export { Wallet };
//# sourceMappingURL=Wallet.js.map