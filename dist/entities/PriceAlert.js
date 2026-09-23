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
import { Property } from "./Property.js";
let PriceAlert = class PriceAlert extends BaseEntity {
    tenantId;
    propertyId;
    targetPrice;
    isActive;
    tenant;
    property;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], PriceAlert.prototype, "tenantId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], PriceAlert.prototype, "propertyId", void 0);
__decorate([
    Column({ type: "bigint", nullable: true }),
    __metadata("design:type", Number)
], PriceAlert.prototype, "targetPrice", void 0);
__decorate([
    Column({ default: true }),
    __metadata("design:type", Boolean)
], PriceAlert.prototype, "isActive", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: "CASCADE" }),
    JoinColumn({ name: "tenantId" }),
    __metadata("design:type", User)
], PriceAlert.prototype, "tenant", void 0);
__decorate([
    ManyToOne(() => Property, { onDelete: "CASCADE" }),
    JoinColumn({ name: "propertyId" }),
    __metadata("design:type", Property)
], PriceAlert.prototype, "property", void 0);
PriceAlert = __decorate([
    Entity("price_alerts")
], PriceAlert);
export { PriceAlert };
//# sourceMappingURL=PriceAlert.js.map