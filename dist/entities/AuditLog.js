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
let AuditLog = class AuditLog extends BaseEntity {
    adminId;
    action;
    targetType;
    targetId;
    meta;
    performedAt;
    admin;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], AuditLog.prototype, "adminId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], AuditLog.prototype, "action", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], AuditLog.prototype, "targetType", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], AuditLog.prototype, "targetId", void 0);
__decorate([
    Column({ type: "jsonb", nullable: true }),
    __metadata("design:type", Object)
], AuditLog.prototype, "meta", void 0);
__decorate([
    Column({ type: "timestamp" }),
    __metadata("design:type", Date)
], AuditLog.prototype, "performedAt", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "adminId" }),
    __metadata("design:type", User)
], AuditLog.prototype, "admin", void 0);
AuditLog = __decorate([
    Entity("audit_logs")
], AuditLog);
export { AuditLog };
//# sourceMappingURL=AuditLog.js.map