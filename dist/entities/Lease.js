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
import { Application } from "./Application.js";
export var LeaseStatus;
(function (LeaseStatus) {
    LeaseStatus["PENDING_SIGNATURE"] = "pending_signature";
    LeaseStatus["ACTIVE"] = "active";
    LeaseStatus["EXPIRED"] = "expired";
    LeaseStatus["TERMINATED"] = "terminated";
    LeaseStatus["RENEWED"] = "renewed";
})(LeaseStatus || (LeaseStatus = {}));
let Lease = class Lease extends BaseEntity {
    applicationId;
    tenantId;
    propertyId;
    unitId;
    landlordId;
    status;
    startDate;
    endDate;
    monthlyRent;
    agreementFee;
    cautionFee;
    deletedAt;
    application;
    tenant;
    property;
    unit;
    landlord;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], Lease.prototype, "applicationId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Lease.prototype, "tenantId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Lease.prototype, "propertyId", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Lease.prototype, "unitId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Lease.prototype, "landlordId", void 0);
__decorate([
    Column({ type: "enum", enum: LeaseStatus, default: LeaseStatus.PENDING_SIGNATURE }),
    __metadata("design:type", String)
], Lease.prototype, "status", void 0);
__decorate([
    Column({ type: "date" }),
    __metadata("design:type", Date)
], Lease.prototype, "startDate", void 0);
__decorate([
    Column({ type: "date" }),
    __metadata("design:type", Date)
], Lease.prototype, "endDate", void 0);
__decorate([
    Column({ type: "bigint" }),
    __metadata("design:type", Number)
], Lease.prototype, "monthlyRent", void 0);
__decorate([
    Column({ type: "bigint" }),
    __metadata("design:type", Number)
], Lease.prototype, "agreementFee", void 0);
__decorate([
    Column({ type: "bigint" }),
    __metadata("design:type", Number)
], Lease.prototype, "cautionFee", void 0);
__decorate([
    DeleteDateColumn(),
    __metadata("design:type", Date)
], Lease.prototype, "deletedAt", void 0);
__decorate([
    ManyToOne(() => Application),
    JoinColumn({ name: "applicationId" }),
    __metadata("design:type", Application)
], Lease.prototype, "application", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "tenantId" }),
    __metadata("design:type", User)
], Lease.prototype, "tenant", void 0);
__decorate([
    ManyToOne(() => Property),
    JoinColumn({ name: "propertyId" }),
    __metadata("design:type", Property)
], Lease.prototype, "property", void 0);
__decorate([
    ManyToOne(() => PropertyUnit, { nullable: true }),
    JoinColumn({ name: "unitId" }),
    __metadata("design:type", PropertyUnit)
], Lease.prototype, "unit", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "landlordId" }),
    __metadata("design:type", User)
], Lease.prototype, "landlord", void 0);
Lease = __decorate([
    Entity("leases")
], Lease);
export { Lease };
//# sourceMappingURL=Lease.js.map