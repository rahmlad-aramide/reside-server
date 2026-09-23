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
import { User } from "./User.js";
export var EscrowStatus;
(function (EscrowStatus) {
    EscrowStatus["PENDING_DEPOSIT"] = "pending_deposit";
    EscrowStatus["FUNDED"] = "funded";
    EscrowStatus["CONDITIONS_MET"] = "conditions_met";
    EscrowStatus["RELEASED"] = "released";
    EscrowStatus["REFUNDED"] = "refunded";
    EscrowStatus["DISPUTED"] = "disputed";
})(EscrowStatus || (EscrowStatus = {}));
let Escrow = class Escrow extends BaseEntity {
    offerId;
    buyerId;
    sellerId;
    amount;
    status;
    paystackReference;
    fundedAt;
    releasedAt;
    offer;
    buyer;
    seller;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], Escrow.prototype, "offerId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Escrow.prototype, "buyerId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Escrow.prototype, "sellerId", void 0);
__decorate([
    Column({ type: "bigint" }),
    __metadata("design:type", Number)
], Escrow.prototype, "amount", void 0);
__decorate([
    Column({ type: "enum", enum: EscrowStatus, default: EscrowStatus.PENDING_DEPOSIT }),
    __metadata("design:type", String)
], Escrow.prototype, "status", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Escrow.prototype, "paystackReference", void 0);
__decorate([
    Column({ type: "timestamp", nullable: true }),
    __metadata("design:type", Date)
], Escrow.prototype, "fundedAt", void 0);
__decorate([
    Column({ type: "timestamp", nullable: true }),
    __metadata("design:type", Date)
], Escrow.prototype, "releasedAt", void 0);
__decorate([
    ManyToOne(() => PurchaseOffer),
    JoinColumn({ name: "offerId" }),
    __metadata("design:type", PurchaseOffer)
], Escrow.prototype, "offer", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "buyerId" }),
    __metadata("design:type", User)
], Escrow.prototype, "buyer", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "sellerId" }),
    __metadata("design:type", User)
], Escrow.prototype, "seller", void 0);
Escrow = __decorate([
    Entity("escrows")
], Escrow);
export { Escrow };
//# sourceMappingURL=Escrow.js.map