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
let Review = class Review extends BaseEntity {
    tenantId;
    propertyId;
    rating;
    content;
    isVerified;
    tenant;
    property;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], Review.prototype, "tenantId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Review.prototype, "propertyId", void 0);
__decorate([
    Column({ type: "int" }),
    __metadata("design:type", Number)
], Review.prototype, "rating", void 0);
__decorate([
    Column({ type: "text", nullable: true }),
    __metadata("design:type", String)
], Review.prototype, "content", void 0);
__decorate([
    Column({ default: false }),
    __metadata("design:type", Boolean)
], Review.prototype, "isVerified", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: "CASCADE" }),
    JoinColumn({ name: "tenantId" }),
    __metadata("design:type", User)
], Review.prototype, "tenant", void 0);
__decorate([
    ManyToOne(() => Property, { onDelete: "CASCADE" }),
    JoinColumn({ name: "propertyId" }),
    __metadata("design:type", Property)
], Review.prototype, "property", void 0);
Review = __decorate([
    Entity("reviews")
], Review);
export { Review };
//# sourceMappingURL=Review.js.map