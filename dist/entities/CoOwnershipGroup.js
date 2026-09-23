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
export var CoOwnershipStatus;
(function (CoOwnershipStatus) {
    CoOwnershipStatus["FORMING"] = "forming";
    CoOwnershipStatus["ACTIVE"] = "active";
    CoOwnershipStatus["DISSOLVED"] = "dissolved";
})(CoOwnershipStatus || (CoOwnershipStatus = {}));
let CoOwnershipGroup = class CoOwnershipGroup extends BaseEntity {
    propertyId;
    name;
    maxMembers;
    totalPrice;
    status;
    property;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], CoOwnershipGroup.prototype, "propertyId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], CoOwnershipGroup.prototype, "name", void 0);
__decorate([
    Column({ type: "int" }),
    __metadata("design:type", Number)
], CoOwnershipGroup.prototype, "maxMembers", void 0);
__decorate([
    Column({ type: "bigint" }),
    __metadata("design:type", Number)
], CoOwnershipGroup.prototype, "totalPrice", void 0);
__decorate([
    Column({ type: "enum", enum: CoOwnershipStatus, default: CoOwnershipStatus.FORMING }),
    __metadata("design:type", String)
], CoOwnershipGroup.prototype, "status", void 0);
__decorate([
    ManyToOne(() => Property),
    JoinColumn({ name: "propertyId" }),
    __metadata("design:type", Property)
], CoOwnershipGroup.prototype, "property", void 0);
CoOwnershipGroup = __decorate([
    Entity("co_ownership_groups")
], CoOwnershipGroup);
export { CoOwnershipGroup };
//# sourceMappingURL=CoOwnershipGroup.js.map