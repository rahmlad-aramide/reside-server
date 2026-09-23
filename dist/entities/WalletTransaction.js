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
import { Wallet } from "./Wallet.js";
export var WalletTransactionType;
(function (WalletTransactionType) {
    WalletTransactionType["DEPOSIT"] = "deposit";
    WalletTransactionType["WITHDRAWAL"] = "withdrawal";
    WalletTransactionType["RENT_PAYMENT"] = "rent_payment";
    WalletTransactionType["REFUND"] = "refund";
    WalletTransactionType["FEE"] = "fee";
})(WalletTransactionType || (WalletTransactionType = {}));
export var WalletTransactionStatus;
(function (WalletTransactionStatus) {
    WalletTransactionStatus["PENDING"] = "pending";
    WalletTransactionStatus["SUCCESS"] = "success";
    WalletTransactionStatus["FAILED"] = "failed";
})(WalletTransactionStatus || (WalletTransactionStatus = {}));
let WalletTransaction = class WalletTransaction extends BaseEntity {
    walletId;
    type;
    amount;
    balanceBefore;
    balanceAfter;
    reference;
    status;
    description;
    wallet;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], WalletTransaction.prototype, "walletId", void 0);
__decorate([
    Column({ type: "enum", enum: WalletTransactionType }),
    __metadata("design:type", String)
], WalletTransaction.prototype, "type", void 0);
__decorate([
    Column({ type: "bigint" }),
    __metadata("design:type", Number)
], WalletTransaction.prototype, "amount", void 0);
__decorate([
    Column({ type: "bigint" }),
    __metadata("design:type", Number)
], WalletTransaction.prototype, "balanceBefore", void 0);
__decorate([
    Column({ type: "bigint" }),
    __metadata("design:type", Number)
], WalletTransaction.prototype, "balanceAfter", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], WalletTransaction.prototype, "reference", void 0);
__decorate([
    Column({ type: "enum", enum: WalletTransactionStatus, default: WalletTransactionStatus.PENDING }),
    __metadata("design:type", String)
], WalletTransaction.prototype, "status", void 0);
__decorate([
    Column({ type: "text", nullable: true }),
    __metadata("design:type", String)
], WalletTransaction.prototype, "description", void 0);
__decorate([
    ManyToOne(() => Wallet, { onDelete: "CASCADE" }),
    JoinColumn({ name: "walletId" }),
    __metadata("design:type", Wallet)
], WalletTransaction.prototype, "wallet", void 0);
WalletTransaction = __decorate([
    Entity("wallet_transactions")
], WalletTransaction);
export { WalletTransaction };
//# sourceMappingURL=WalletTransaction.js.map