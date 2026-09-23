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
import { CoOwnershipGroup } from "./CoOwnershipGroup.js";
import { User } from "./User.js";
export var MemberStatus;
(function (MemberStatus) {
    MemberStatus["INVITED"] = "invited";
    MemberStatus["ACTIVE"] = "active";
    MemberStatus["EXITED"] = "exited";
})(MemberStatus || (MemberStatus = {}));
let CoOwnershipMember = class CoOwnershipMember extends BaseEntity {
    groupId;
    userId;
    ownershipPercent;
    contribution;
    status;
    group;
    user;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], CoOwnershipMember.prototype, "groupId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], CoOwnershipMember.prototype, "userId", void 0);
__decorate([
    Column({ type: "decimal", precision: 5, scale: 2 }),
    __metadata("design:type", Number)
], CoOwnershipMember.prototype, "ownershipPercent", void 0);
__decorate([
    Column({ type: "bigint" }),
    __metadata("design:type", Number)
], CoOwnershipMember.prototype, "contribution", void 0);
__decorate([
    Column({ type: "enum", enum: MemberStatus, default: MemberStatus.INVITED }),
    __metadata("design:type", String)
], CoOwnershipMember.prototype, "status", void 0);
__decorate([
    ManyToOne(() => CoOwnershipGroup, { onDelete: "CASCADE" }),
    JoinColumn({ name: "groupId" }),
    __metadata("design:type", CoOwnershipGroup)
], CoOwnershipMember.prototype, "group", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "userId" }),
    __metadata("design:type", User)
], CoOwnershipMember.prototype, "user", void 0);
CoOwnershipMember = __decorate([
    Entity("co_ownership_members"),
    Unique(["groupId", "userId"])
], CoOwnershipMember);
export { CoOwnershipMember };
//# sourceMappingURL=CoOwnershipMember.js.map