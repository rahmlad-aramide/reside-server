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
import { Property } from "./Property.js";
import { PropertyUnit } from "./PropertyUnit.js";
export var ApplicationStatus;
(function (ApplicationStatus) {
    ApplicationStatus["DRAFT"] = "draft";
    ApplicationStatus["SUBMITTED"] = "submitted";
    ApplicationStatus["UNDER_REVIEW"] = "under_review";
    ApplicationStatus["APPROVED"] = "approved";
    ApplicationStatus["REJECTED"] = "rejected";
    ApplicationStatus["WITHDRAWN"] = "withdrawn";
})(ApplicationStatus || (ApplicationStatus = {}));
let Application = class Application extends BaseEntity {
    tenantId;
    propertyId;
    unitId;
    agentId;
    status;
    step;
    moveInDate;
    leaseDurationMonths;
    reason;
    deletedAt;
    tenant;
    property;
    unit;
    agent;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], Application.prototype, "tenantId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Application.prototype, "propertyId", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Application.prototype, "unitId", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Application.prototype, "agentId", void 0);
__decorate([
    Column({ type: "enum", enum: ApplicationStatus, default: ApplicationStatus.DRAFT }),
    __metadata("design:type", String)
], Application.prototype, "status", void 0);
__decorate([
    Column({ type: "int", default: 1 }),
    __metadata("design:type", Number)
], Application.prototype, "step", void 0);
__decorate([
    Column({ type: "date", nullable: true }),
    __metadata("design:type", Date)
], Application.prototype, "moveInDate", void 0);
__decorate([
    Column({ type: "int", nullable: true }),
    __metadata("design:type", Number)
], Application.prototype, "leaseDurationMonths", void 0);
__decorate([
    Column({ type: "text", nullable: true }),
    __metadata("design:type", String)
], Application.prototype, "reason", void 0);
__decorate([
    DeleteDateColumn(),
    __metadata("design:type", Date)
], Application.prototype, "deletedAt", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: "CASCADE" }),
    JoinColumn({ name: "tenantId" }),
    __metadata("design:type", User)
], Application.prototype, "tenant", void 0);
__decorate([
    ManyToOne(() => Property),
    JoinColumn({ name: "propertyId" }),
    __metadata("design:type", Property)
], Application.prototype, "property", void 0);
__decorate([
    ManyToOne(() => PropertyUnit, { nullable: true }),
    JoinColumn({ name: "unitId" }),
    __metadata("design:type", PropertyUnit)
], Application.prototype, "unit", void 0);
__decorate([
    ManyToOne(() => User, { nullable: true }),
    JoinColumn({ name: "agentId" }),
    __metadata("design:type", User)
], Application.prototype, "agent", void 0);
Application = __decorate([
    Entity("applications")
], Application);
export { Application };
//# sourceMappingURL=Application.js.map