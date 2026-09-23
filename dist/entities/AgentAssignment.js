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
import { Application } from "./Application.js";
let AgentAssignment = class AgentAssignment extends BaseEntity {
    agentId;
    applicationId;
    assignedAt;
    agent;
    application;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], AgentAssignment.prototype, "agentId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], AgentAssignment.prototype, "applicationId", void 0);
__decorate([
    Column({ type: "timestamp" }),
    __metadata("design:type", Date)
], AgentAssignment.prototype, "assignedAt", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "agentId" }),
    __metadata("design:type", User)
], AgentAssignment.prototype, "agent", void 0);
__decorate([
    ManyToOne(() => Application),
    JoinColumn({ name: "applicationId" }),
    __metadata("design:type", Application)
], AgentAssignment.prototype, "application", void 0);
AgentAssignment = __decorate([
    Entity("agent_assignments")
], AgentAssignment);
export { AgentAssignment };
//# sourceMappingURL=AgentAssignment.js.map