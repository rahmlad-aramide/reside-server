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
import { Property } from "./Property.js";
let PriceHistory = class PriceHistory extends BaseEntity {
    propertyId;
    oldPrice;
    newPrice;
    property;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], PriceHistory.prototype, "propertyId", void 0);
__decorate([
    Column({ type: "bigint" }),
    __metadata("design:type", Number)
], PriceHistory.prototype, "oldPrice", void 0);
__decorate([
    Column({ type: "bigint" }),
    __metadata("design:type", Number)
], PriceHistory.prototype, "newPrice", void 0);
__decorate([
    ManyToOne(() => Property, { onDelete: "CASCADE" }),
    JoinColumn({ name: "propertyId" }),
    __metadata("design:type", Property)
], PriceHistory.prototype, "property", void 0);
PriceHistory = __decorate([
    Entity("price_histories")
], PriceHistory);
export { PriceHistory };
//# sourceMappingURL=PriceHistory.js.map