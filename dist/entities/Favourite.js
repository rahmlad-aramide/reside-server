var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, Column, ManyToOne, JoinColumn, Unique } from "typeorm";
import { BaseEntity } from "./BaseEntity.js";
import { User } from "./User.js";
import { Property } from "./Property.js";
let Favourite = class Favourite extends BaseEntity {
    tenantId;
    propertyId;
    tenant;
    property;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], Favourite.prototype, "tenantId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Favourite.prototype, "propertyId", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: "CASCADE" }),
    JoinColumn({ name: "tenantId" }),
    __metadata("design:type", User)
], Favourite.prototype, "tenant", void 0);
__decorate([
    ManyToOne(() => Property, { onDelete: "CASCADE" }),
    JoinColumn({ name: "propertyId" }),
    __metadata("design:type", Property)
], Favourite.prototype, "property", void 0);
Favourite = __decorate([
    Entity("favourites"),
    Unique(["tenantId", "propertyId"])
], Favourite);
export { Favourite };
//# sourceMappingURL=Favourite.js.map