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
import { User } from "./User.js";
export var PropertyType;
(function (PropertyType) {
    PropertyType["APARTMENT"] = "apartment";
    PropertyType["DUPLEX"] = "duplex";
    PropertyType["BUNGALOW"] = "bungalow";
    PropertyType["STUDIO"] = "studio";
    PropertyType["COMMERCIAL"] = "commercial";
    PropertyType["LAND"] = "land";
    PropertyType["STOREY_BUILDING"] = "storey_building";
    PropertyType["TERRACE"] = "terrace";
    PropertyType["SEMI_DETACHED"] = "semi_detached";
    PropertyType["DETACHED"] = "detached";
    PropertyType["PENTHOUSE"] = "penthouse";
})(PropertyType || (PropertyType = {}));
export var PropertyStatus;
(function (PropertyStatus) {
    PropertyStatus["DRAFT"] = "draft";
    PropertyStatus["PENDING_REVIEW"] = "pending_review";
    PropertyStatus["PUBLISHED"] = "published";
    PropertyStatus["RENTED"] = "rented";
    PropertyStatus["FOR_SALE"] = "for_sale";
    PropertyStatus["SOLD"] = "sold";
    PropertyStatus["ARCHIVED"] = "archived";
})(PropertyStatus || (PropertyStatus = {}));
export var PropertyPurpose;
(function (PropertyPurpose) {
    PropertyPurpose["RENT"] = "rent";
    PropertyPurpose["SALE"] = "sale";
    PropertyPurpose["BOTH"] = "both";
})(PropertyPurpose || (PropertyPurpose = {}));
let Property = class Property extends BaseEntity {
    landlordId;
    title;
    description;
    type;
    status;
    purpose;
    address;
    lga;
    state;
    latitude;
    longitude;
    nearestLandmark;
    totalUnits;
    availableUnits;
    basePrice;
    agreementFeePercent;
    cautionFeePercent;
    amenities;
    isFeatured;
    walkScore;
    transitScore;
    availableFrom;
    totalAreaSqm;
    deletedAt;
    landlord;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], Property.prototype, "landlordId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Property.prototype, "title", void 0);
__decorate([
    Column({ type: "text", nullable: true }),
    __metadata("design:type", String)
], Property.prototype, "description", void 0);
__decorate([
    Column({ type: "enum", enum: PropertyType }),
    __metadata("design:type", String)
], Property.prototype, "type", void 0);
__decorate([
    Column({ type: "enum", enum: PropertyStatus, default: PropertyStatus.DRAFT }),
    __metadata("design:type", String)
], Property.prototype, "status", void 0);
__decorate([
    Column({ type: "enum", enum: PropertyPurpose, default: PropertyPurpose.RENT }),
    __metadata("design:type", String)
], Property.prototype, "purpose", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Property.prototype, "address", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Property.prototype, "lga", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Property.prototype, "state", void 0);
__decorate([
    Column({ type: "decimal", precision: 10, scale: 7, nullable: true }),
    __metadata("design:type", Number)
], Property.prototype, "latitude", void 0);
__decorate([
    Column({ type: "decimal", precision: 10, scale: 7, nullable: true }),
    __metadata("design:type", Number)
], Property.prototype, "longitude", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Property.prototype, "nearestLandmark", void 0);
__decorate([
    Column({ type: "int", default: 0 }),
    __metadata("design:type", Number)
], Property.prototype, "totalUnits", void 0);
__decorate([
    Column({ type: "int", default: 0 }),
    __metadata("design:type", Number)
], Property.prototype, "availableUnits", void 0);
__decorate([
    Column({ type: "bigint", default: 0 }),
    __metadata("design:type", Number)
], Property.prototype, "basePrice", void 0);
__decorate([
    Column({ type: "decimal", precision: 5, scale: 2, default: 10 }),
    __metadata("design:type", Number)
], Property.prototype, "agreementFeePercent", void 0);
__decorate([
    Column({ type: "decimal", precision: 5, scale: 2, default: 5 }),
    __metadata("design:type", Number)
], Property.prototype, "cautionFeePercent", void 0);
__decorate([
    Column({ type: "jsonb", nullable: true }),
    __metadata("design:type", Array)
], Property.prototype, "amenities", void 0);
__decorate([
    Column({ default: false }),
    __metadata("design:type", Boolean)
], Property.prototype, "isFeatured", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Number)
], Property.prototype, "walkScore", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Number)
], Property.prototype, "transitScore", void 0);
__decorate([
    Column({ type: "date", nullable: true }),
    __metadata("design:type", Date)
], Property.prototype, "availableFrom", void 0);
__decorate([
    Column({ type: "int", nullable: true }),
    __metadata("design:type", Number)
], Property.prototype, "totalAreaSqm", void 0);
__decorate([
    DeleteDateColumn(),
    __metadata("design:type", Date)
], Property.prototype, "deletedAt", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "landlordId" }),
    __metadata("design:type", User)
], Property.prototype, "landlord", void 0);
Property = __decorate([
    Entity("properties")
], Property);
export { Property };
//# sourceMappingURL=Property.js.map