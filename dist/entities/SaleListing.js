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
import { Property } from "./Property.js";
import { User } from "./User.js";
export var SaleListingStatus;
(function (SaleListingStatus) {
    SaleListingStatus["DRAFT"] = "draft";
    SaleListingStatus["ACTIVE"] = "active";
    SaleListingStatus["UNDER_OFFER"] = "under_offer";
    SaleListingStatus["SOLD"] = "sold";
    SaleListingStatus["WITHDRAWN"] = "withdrawn";
})(SaleListingStatus || (SaleListingStatus = {}));
let SaleListing = class SaleListing extends BaseEntity {
    propertyId;
    sellerId;
    askingPrice;
    status;
    negotiable;
    legalDocuments;
    sellerNote;
    deletedAt;
    property;
    seller;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], SaleListing.prototype, "propertyId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], SaleListing.prototype, "sellerId", void 0);
__decorate([
    Column({ type: "bigint" }),
    __metadata("design:type", Number)
], SaleListing.prototype, "askingPrice", void 0);
__decorate([
    Column({ type: "enum", enum: SaleListingStatus, default: SaleListingStatus.DRAFT }),
    __metadata("design:type", String)
], SaleListing.prototype, "status", void 0);
__decorate([
    Column({ type: "text", nullable: true }),
    __metadata("design:type", Boolean)
], SaleListing.prototype, "negotiable", void 0);
__decorate([
    Column({ type: "jsonb", nullable: true }),
    __metadata("design:type", Array)
], SaleListing.prototype, "legalDocuments", void 0);
__decorate([
    Column({ type: "text", nullable: true }),
    __metadata("design:type", String)
], SaleListing.prototype, "sellerNote", void 0);
__decorate([
    DeleteDateColumn(),
    __metadata("design:type", Date)
], SaleListing.prototype, "deletedAt", void 0);
__decorate([
    ManyToOne(() => Property),
    JoinColumn({ name: "propertyId" }),
    __metadata("design:type", Property)
], SaleListing.prototype, "property", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "sellerId" }),
    __metadata("design:type", User)
], SaleListing.prototype, "seller", void 0);
SaleListing = __decorate([
    Entity("sale_listings")
], SaleListing);
export { SaleListing };
//# sourceMappingURL=SaleListing.js.map