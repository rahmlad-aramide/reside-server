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
export var UnitType;
(function (UnitType) {
    UnitType["MINI_FLAT"] = "mini_flat";
    UnitType["STUDIO"] = "studio";
    UnitType["ONE_BED"] = "1_bed";
    UnitType["TWO_BED"] = "2_bed";
    UnitType["THREE_BED"] = "3_bed";
    UnitType["FOUR_BED"] = "4_bed";
    UnitType["FIVE_BED_PLUS"] = "5_bed_plus";
    UnitType["DUPLEX"] = "duplex";
    UnitType["PENTHOUSE"] = "penthouse";
    UnitType["COMMERCIAL"] = "commercial";
})(UnitType || (UnitType = {}));
export var UnitStatus;
(function (UnitStatus) {
    UnitStatus["AVAILABLE"] = "available";
    UnitStatus["OCCUPIED"] = "occupied";
    UnitStatus["MAINTENANCE"] = "maintenance";
    UnitStatus["RESERVED"] = "reserved";
})(UnitStatus || (UnitStatus = {}));
let PropertyUnit = class PropertyUnit extends BaseEntity {
    propertyId;
    unitName;
    floor;
    type;
    rentAmount;
    status;
    bedroomCount;
    bathroomCount;
    isFurnished;
    description;
    property;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], PropertyUnit.prototype, "propertyId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], PropertyUnit.prototype, "unitName", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Number)
], PropertyUnit.prototype, "floor", void 0);
__decorate([
    Column({ type: "enum", enum: UnitType }),
    __metadata("design:type", String)
], PropertyUnit.prototype, "type", void 0);
__decorate([
    Column({ type: "bigint" }),
    __metadata("design:type", Number)
], PropertyUnit.prototype, "rentAmount", void 0);
__decorate([
    Column({ type: "enum", enum: UnitStatus, default: UnitStatus.AVAILABLE }),
    __metadata("design:type", String)
], PropertyUnit.prototype, "status", void 0);
__decorate([
    Column({ default: 0 }),
    __metadata("design:type", Number)
], PropertyUnit.prototype, "bedroomCount", void 0);
__decorate([
    Column({ default: 0 }),
    __metadata("design:type", Number)
], PropertyUnit.prototype, "bathroomCount", void 0);
__decorate([
    Column({ default: false }),
    __metadata("design:type", Boolean)
], PropertyUnit.prototype, "isFurnished", void 0);
__decorate([
    Column({ type: "text", nullable: true }),
    __metadata("design:type", String)
], PropertyUnit.prototype, "description", void 0);
__decorate([
    ManyToOne(() => Property),
    JoinColumn({ name: "propertyId" }),
    __metadata("design:type", Property)
], PropertyUnit.prototype, "property", void 0);
PropertyUnit = __decorate([
    Entity("property_units")
], PropertyUnit);
export { PropertyUnit };
//# sourceMappingURL=PropertyUnit.js.map