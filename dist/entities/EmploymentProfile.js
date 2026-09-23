var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, Column, OneToOne, JoinColumn } from "typeorm";
import { BaseEntity } from "./BaseEntity.js";
import { User } from "./User.js";
export var IncomeRange;
(function (IncomeRange) {
    IncomeRange["BELOW_100K"] = "below_100k";
    IncomeRange["FROM_100K_TO_500K"] = "100k_500k";
    IncomeRange["FROM_500K_TO_1M"] = "500k_1m";
    IncomeRange["FROM_1M_TO_5M"] = "1m_5m";
    IncomeRange["ABOVE_5M"] = "above_5m";
})(IncomeRange || (IncomeRange = {}));
let EmploymentProfile = class EmploymentProfile extends BaseEntity {
    userId;
    employerName;
    jobTitle;
    incomeRange;
    workAddress;
    user;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], EmploymentProfile.prototype, "userId", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], EmploymentProfile.prototype, "employerName", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], EmploymentProfile.prototype, "jobTitle", void 0);
__decorate([
    Column({ type: "enum", enum: IncomeRange, nullable: true }),
    __metadata("design:type", String)
], EmploymentProfile.prototype, "incomeRange", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], EmploymentProfile.prototype, "workAddress", void 0);
__decorate([
    OneToOne(() => User),
    JoinColumn({ name: "userId" }),
    __metadata("design:type", User)
], EmploymentProfile.prototype, "user", void 0);
EmploymentProfile = __decorate([
    Entity("employment_profiles")
], EmploymentProfile);
export { EmploymentProfile };
//# sourceMappingURL=EmploymentProfile.js.map