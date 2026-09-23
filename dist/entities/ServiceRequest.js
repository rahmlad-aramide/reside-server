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
export var ServiceType;
(function (ServiceType) {
    ServiceType["KEY_REPLACEMENT"] = "key_replacement";
    ServiceType["PLUMBER"] = "plumber";
    ServiceType["ELECTRICIAN"] = "electrician";
    ServiceType["CARPENTER"] = "carpenter";
    ServiceType["OTHER"] = "other";
})(ServiceType || (ServiceType = {}));
export var ServiceStatus;
(function (ServiceStatus) {
    ServiceStatus["PENDING"] = "pending";
    ServiceStatus["ASSIGNED"] = "assigned";
    ServiceStatus["IN_PROGRESS"] = "in_progress";
    ServiceStatus["COMPLETED"] = "completed";
    ServiceStatus["CANCELLED"] = "cancelled";
})(ServiceStatus || (ServiceStatus = {}));
let ServiceRequest = class ServiceRequest extends BaseEntity {
    tenantId;
    type;
    description;
    status;
    tenant;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], ServiceRequest.prototype, "tenantId", void 0);
__decorate([
    Column({ type: "enum", enum: ServiceType }),
    __metadata("design:type", String)
], ServiceRequest.prototype, "type", void 0);
__decorate([
    Column({ type: "text" }),
    __metadata("design:type", String)
], ServiceRequest.prototype, "description", void 0);
__decorate([
    Column({ type: "enum", enum: ServiceStatus, default: ServiceStatus.PENDING }),
    __metadata("design:type", String)
], ServiceRequest.prototype, "status", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "tenantId" }),
    __metadata("design:type", User)
], ServiceRequest.prototype, "tenant", void 0);
ServiceRequest = __decorate([
    Entity("service_requests")
], ServiceRequest);
export { ServiceRequest };
//# sourceMappingURL=ServiceRequest.js.map