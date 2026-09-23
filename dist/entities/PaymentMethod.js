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
export var PaymentMethodType;
(function (PaymentMethodType) {
    PaymentMethodType["CARD"] = "card";
    PaymentMethodType["BANK_TRANSFER"] = "bank_transfer";
    PaymentMethodType["USSD"] = "ussd";
})(PaymentMethodType || (PaymentMethodType = {}));
let PaymentMethod = class PaymentMethod extends BaseEntity {
    userId;
    type;
    last4;
    bankName;
    paystackToken;
    isDefault;
    user;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], PaymentMethod.prototype, "userId", void 0);
__decorate([
    Column({ type: "enum", enum: PaymentMethodType }),
    __metadata("design:type", String)
], PaymentMethod.prototype, "type", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], PaymentMethod.prototype, "last4", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], PaymentMethod.prototype, "bankName", void 0);
__decorate([
    Column({ nullable: true, select: false }),
    __metadata("design:type", String)
], PaymentMethod.prototype, "paystackToken", void 0);
__decorate([
    Column({ default: false }),
    __metadata("design:type", Boolean)
], PaymentMethod.prototype, "isDefault", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: "CASCADE" }),
    JoinColumn({ name: "userId" }),
    __metadata("design:type", User)
], PaymentMethod.prototype, "user", void 0);
PaymentMethod = __decorate([
    Entity("payment_methods")
], PaymentMethod);
export { PaymentMethod };
//# sourceMappingURL=PaymentMethod.js.map