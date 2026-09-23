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
export var MaintenanceCategory;
(function (MaintenanceCategory) {
    MaintenanceCategory["PLUMBING"] = "plumbing";
    MaintenanceCategory["ELECTRICAL"] = "electrical";
    MaintenanceCategory["STRUCTURAL"] = "structural";
    MaintenanceCategory["APPLIANCE"] = "appliance";
    MaintenanceCategory["PEST_CONTROL"] = "pest_control";
    MaintenanceCategory["HVAC"] = "hvac";
    MaintenanceCategory["SECURITY"] = "security";
    MaintenanceCategory["OTHER"] = "other";
})(MaintenanceCategory || (MaintenanceCategory = {}));
export var MaintenanceStatus;
(function (MaintenanceStatus) {
    MaintenanceStatus["SUBMITTED"] = "submitted";
    MaintenanceStatus["ACKNOWLEDGED"] = "acknowledged";
    MaintenanceStatus["IN_PROGRESS"] = "in_progress";
    MaintenanceStatus["RESOLVED"] = "resolved";
    MaintenanceStatus["CLOSED"] = "closed";
})(MaintenanceStatus || (MaintenanceStatus = {}));
let MaintenanceRequest = class MaintenanceRequest extends BaseEntity {
    tenantId;
    propertyId;
    category;
    description;
    photoUrls;
    status;
    tenant;
    property;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], MaintenanceRequest.prototype, "tenantId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], MaintenanceRequest.prototype, "propertyId", void 0);
__decorate([
    Column({ type: "enum", enum: MaintenanceCategory }),
    __metadata("design:type", String)
], MaintenanceRequest.prototype, "category", void 0);
__decorate([
    Column({ type: "text" }),
    __metadata("design:type", String)
], MaintenanceRequest.prototype, "description", void 0);
__decorate([
    Column({ type: "jsonb", nullable: true }),
    __metadata("design:type", Array)
], MaintenanceRequest.prototype, "photoUrls", void 0);
__decorate([
    Column({ type: "enum", enum: MaintenanceStatus, default: MaintenanceStatus.SUBMITTED }),
    __metadata("design:type", String)
], MaintenanceRequest.prototype, "status", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "tenantId" }),
    __metadata("design:type", User)
], MaintenanceRequest.prototype, "tenant", void 0);
__decorate([
    ManyToOne(() => Property),
    JoinColumn({ name: "propertyId" }),
    __metadata("design:type", Property)
], MaintenanceRequest.prototype, "property", void 0);
MaintenanceRequest = __decorate([
    Entity("maintenance_requests")
], MaintenanceRequest);
export { MaintenanceRequest };
//# sourceMappingURL=MaintenanceRequest.js.map