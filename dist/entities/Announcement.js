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
export var AnnouncementAudience;
(function (AnnouncementAudience) {
    AnnouncementAudience["ALL_TENANTS"] = "all_tenants";
    AnnouncementAudience["PROPERTY_TENANTS"] = "property_tenants";
    AnnouncementAudience["SPECIFIC_UNIT"] = "specific_unit";
})(AnnouncementAudience || (AnnouncementAudience = {}));
let Announcement = class Announcement extends BaseEntity {
    landlordId;
    propertyId;
    unitId;
    title;
    body;
    audience;
    scheduledAt;
    sentAt;
    landlord;
    property;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], Announcement.prototype, "landlordId", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Announcement.prototype, "propertyId", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Announcement.prototype, "unitId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Announcement.prototype, "title", void 0);
__decorate([
    Column({ type: "text" }),
    __metadata("design:type", String)
], Announcement.prototype, "body", void 0);
__decorate([
    Column({ type: "enum", enum: AnnouncementAudience, default: AnnouncementAudience.PROPERTY_TENANTS }),
    __metadata("design:type", String)
], Announcement.prototype, "audience", void 0);
__decorate([
    Column({ type: "timestamp", nullable: true }),
    __metadata("design:type", Date)
], Announcement.prototype, "scheduledAt", void 0);
__decorate([
    Column({ type: "timestamp", nullable: true }),
    __metadata("design:type", Date)
], Announcement.prototype, "sentAt", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "landlordId" }),
    __metadata("design:type", User)
], Announcement.prototype, "landlord", void 0);
__decorate([
    ManyToOne(() => Property, { nullable: true }),
    JoinColumn({ name: "propertyId" }),
    __metadata("design:type", Property)
], Announcement.prototype, "property", void 0);
Announcement = __decorate([
    Entity("announcements")
], Announcement);
export { Announcement };
//# sourceMappingURL=Announcement.js.map