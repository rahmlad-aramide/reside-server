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
export var ReportCategory;
(function (ReportCategory) {
    ReportCategory["NOISE"] = "noise";
    ReportCategory["SAFETY"] = "safety";
    ReportCategory["MAINTENANCE"] = "maintenance";
    ReportCategory["FRAUD"] = "fraud";
    ReportCategory["OTHER"] = "other";
})(ReportCategory || (ReportCategory = {}));
let AnonymousReport = class AnonymousReport extends BaseEntity {
    description;
    category;
    propertyId;
    property;
};
__decorate([
    Column({ type: "text" }),
    __metadata("design:type", String)
], AnonymousReport.prototype, "description", void 0);
__decorate([
    Column({ type: "enum", enum: ReportCategory }),
    __metadata("design:type", String)
], AnonymousReport.prototype, "category", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], AnonymousReport.prototype, "propertyId", void 0);
__decorate([
    ManyToOne(() => Property, { nullable: true }),
    JoinColumn({ name: "propertyId" }),
    __metadata("design:type", Property)
], AnonymousReport.prototype, "property", void 0);
AnonymousReport = __decorate([
    Entity("anonymous_reports")
], AnonymousReport);
export { AnonymousReport };
//# sourceMappingURL=AnonymousReport.js.map