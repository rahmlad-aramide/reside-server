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
import { SaleListing } from "./SaleListing.js";
import { User } from "./User.js";
export var OfferStatus;
(function (OfferStatus) {
    OfferStatus["PENDING"] = "pending";
    OfferStatus["COUNTERED"] = "countered";
    OfferStatus["ACCEPTED"] = "accepted";
    OfferStatus["REJECTED"] = "rejected";
    OfferStatus["WITHDRAWN"] = "withdrawn";
})(OfferStatus || (OfferStatus = {}));
let PurchaseOffer = class PurchaseOffer extends BaseEntity {
    saleListingId;
    buyerId;
    offerAmount;
    status;
    message;
    counterAmount;
    expiresAt;
    saleListing;
    buyer;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], PurchaseOffer.prototype, "saleListingId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], PurchaseOffer.prototype, "buyerId", void 0);
__decorate([
    Column({ type: "bigint" }),
    __metadata("design:type", Number)
], PurchaseOffer.prototype, "offerAmount", void 0);
__decorate([
    Column({ type: "enum", enum: OfferStatus, default: OfferStatus.PENDING }),
    __metadata("design:type", String)
], PurchaseOffer.prototype, "status", void 0);
__decorate([
    Column({ type: "text", nullable: true }),
    __metadata("design:type", String)
], PurchaseOffer.prototype, "message", void 0);
__decorate([
    Column({ type: "bigint", nullable: true }),
    __metadata("design:type", Number)
], PurchaseOffer.prototype, "counterAmount", void 0);
__decorate([
    Column({ type: "timestamp", nullable: true }),
    __metadata("design:type", Date)
], PurchaseOffer.prototype, "expiresAt", void 0);
__decorate([
    ManyToOne(() => SaleListing),
    JoinColumn({ name: "saleListingId" }),
    __metadata("design:type", SaleListing)
], PurchaseOffer.prototype, "saleListing", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "buyerId" }),
    __metadata("design:type", User)
], PurchaseOffer.prototype, "buyer", void 0);
PurchaseOffer = __decorate([
    Entity("purchase_offers")
], PurchaseOffer);
export { PurchaseOffer };
//# sourceMappingURL=PurchaseOffer.js.map