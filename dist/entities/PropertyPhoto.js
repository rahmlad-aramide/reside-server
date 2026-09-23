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
let PropertyPhoto = class PropertyPhoto extends BaseEntity {
    propertyId;
    url;
    key;
    order;
    caption;
    property;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], PropertyPhoto.prototype, "propertyId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], PropertyPhoto.prototype, "url", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], PropertyPhoto.prototype, "key", void 0);
__decorate([
    Column({ type: "int", default: 0 }),
    __metadata("design:type", Number)
], PropertyPhoto.prototype, "order", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], PropertyPhoto.prototype, "caption", void 0);
__decorate([
    ManyToOne(() => Property, { onDelete: "CASCADE" }),
    JoinColumn({ name: "propertyId" }),
    __metadata("design:type", Property)
], PropertyPhoto.prototype, "property", void 0);
PropertyPhoto = __decorate([
    Entity("property_photos")
], PropertyPhoto);
export { PropertyPhoto };
//# sourceMappingURL=PropertyPhoto.js.map