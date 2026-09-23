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
let BankAccount = class BankAccount extends BaseEntity {
    userId;
    accountNumber;
    bankName;
    bankCode;
    accountName;
    paystackRecipientCode;
    isDefault;
    isVerified;
    user;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], BankAccount.prototype, "userId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], BankAccount.prototype, "accountNumber", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], BankAccount.prototype, "bankName", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], BankAccount.prototype, "bankCode", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], BankAccount.prototype, "accountName", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], BankAccount.prototype, "paystackRecipientCode", void 0);
__decorate([
    Column({ default: false }),
    __metadata("design:type", Boolean)
], BankAccount.prototype, "isDefault", void 0);
__decorate([
    Column({ default: false }),
    __metadata("design:type", Boolean)
], BankAccount.prototype, "isVerified", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: "CASCADE" }),
    JoinColumn({ name: "userId" }),
    __metadata("design:type", User)
], BankAccount.prototype, "user", void 0);
BankAccount = __decorate([
    Entity("bank_accounts")
], BankAccount);
export { BankAccount };
//# sourceMappingURL=BankAccount.js.map