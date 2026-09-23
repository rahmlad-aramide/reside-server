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
export var FloorPlanType;
(function (FloorPlanType) {
    FloorPlanType["TWO_D"] = "2d";
    FloorPlanType["THREE_D"] = "3d";
})(FloorPlanType || (FloorPlanType = {}));
let FloorPlan = class FloorPlan extends BaseEntity {
    propertyId;
    url;
    key;
    type;
    property;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], FloorPlan.prototype, "propertyId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], FloorPlan.prototype, "url", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], FloorPlan.prototype, "key", void 0);
__decorate([
    Column({ type: "enum", enum: FloorPlanType, default: FloorPlanType.TWO_D }),
    __metadata("design:type", String)
], FloorPlan.prototype, "type", void 0);
__decorate([
    ManyToOne(() => Property, { onDelete: "CASCADE" }),
    JoinColumn({ name: "propertyId" }),
    __metadata("design:type", Property)
], FloorPlan.prototype, "property", void 0);
FloorPlan = __decorate([
    Entity("floor_plans")
], FloorPlan);
export { FloorPlan };
//# sourceMappingURL=FloorPlan.js.map