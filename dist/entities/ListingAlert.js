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
let ListingAlert = class ListingAlert extends BaseEntity {
    userId;
    state;
    lga;
    minPrice;
    maxPrice;
    propertyTypes;
    isActive;
    user;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], ListingAlert.prototype, "userId", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], ListingAlert.prototype, "state", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], ListingAlert.prototype, "lga", void 0);
__decorate([
    Column({ type: "bigint", nullable: true }),
    __metadata("design:type", Number)
], ListingAlert.prototype, "minPrice", void 0);
__decorate([
    Column({ type: "bigint", nullable: true }),
    __metadata("design:type", Number)
], ListingAlert.prototype, "maxPrice", void 0);
__decorate([
    Column({ type: "jsonb", nullable: true }),
    __metadata("design:type", Array)
], ListingAlert.prototype, "propertyTypes", void 0);
__decorate([
    Column({ default: true }),
    __metadata("design:type", Boolean)
], ListingAlert.prototype, "isActive", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: "CASCADE" }),
    JoinColumn({ name: "userId" }),
    __metadata("design:type", User)
], ListingAlert.prototype, "user", void 0);
ListingAlert = __decorate([
    Entity("listing_alerts")
], ListingAlert);
export { ListingAlert };
//# sourceMappingURL=ListingAlert.js.map