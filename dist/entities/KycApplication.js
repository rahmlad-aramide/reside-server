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
import { UserRole } from "./User.js";
export var KycStatus;
(function (KycStatus) {
    KycStatus["DRAFT"] = "draft";
    KycStatus["SUBMITTED"] = "submitted";
    KycStatus["UNDER_REVIEW"] = "under_review";
    KycStatus["APPROVED"] = "approved";
    KycStatus["REJECTED"] = "rejected";
    KycStatus["INFO_REQUESTED"] = "info_requested";
})(KycStatus || (KycStatus = {}));
let KycApplication = class KycApplication extends BaseEntity {
    userId;
    role;
    currentStep;
    status;
    // Personal info
    nin;
    // Business info (agent)
    companyName;
    cacNumber;
    officeAddress;
    numberOfProperties;
    // Property details (landlord / seller)
    propertyDetails;
    // Documents
    documents;
    rejectionReason;
    adminNote;
    submittedAt;
    reviewedAt;
    user;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], KycApplication.prototype, "userId", void 0);
__decorate([
    Column({ type: "enum", enum: UserRole }),
    __metadata("design:type", String)
], KycApplication.prototype, "role", void 0);
__decorate([
    Column({ type: "int", default: 1 }),
    __metadata("design:type", Number)
], KycApplication.prototype, "currentStep", void 0);
__decorate([
    Column({ type: "enum", enum: KycStatus, default: KycStatus.DRAFT }),
    __metadata("design:type", String)
], KycApplication.prototype, "status", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], KycApplication.prototype, "nin", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], KycApplication.prototype, "companyName", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], KycApplication.prototype, "cacNumber", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], KycApplication.prototype, "officeAddress", void 0);
__decorate([
    Column({ type: "int", nullable: true }),
    __metadata("design:type", Number)
], KycApplication.prototype, "numberOfProperties", void 0);
__decorate([
    Column({ type: "jsonb", nullable: true }),
    __metadata("design:type", Array)
], KycApplication.prototype, "propertyDetails", void 0);
__decorate([
    Column({ type: "jsonb", nullable: true }),
    __metadata("design:type", Array)
], KycApplication.prototype, "documents", void 0);
__decorate([
    Column({ type: "text", nullable: true }),
    __metadata("design:type", String)
], KycApplication.prototype, "rejectionReason", void 0);
__decorate([
    Column({ type: "text", nullable: true }),
    __metadata("design:type", String)
], KycApplication.prototype, "adminNote", void 0);
__decorate([
    Column({ type: "timestamp", nullable: true }),
    __metadata("design:type", Date)
], KycApplication.prototype, "submittedAt", void 0);
__decorate([
    Column({ type: "timestamp", nullable: true }),
    __metadata("design:type", Date)
], KycApplication.prototype, "reviewedAt", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "userId" }),
    __metadata("design:type", User)
], KycApplication.prototype, "user", void 0);
KycApplication = __decorate([
    Entity("kyc_applications")
], KycApplication);
export { KycApplication };
//# sourceMappingURL=KycApplication.js.map