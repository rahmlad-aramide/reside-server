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
let CommunityNotice = class CommunityNotice extends BaseEntity {
    authorId;
    propertyId;
    title;
    content;
    publishedAt;
    author;
    property;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], CommunityNotice.prototype, "authorId", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], CommunityNotice.prototype, "propertyId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], CommunityNotice.prototype, "title", void 0);
__decorate([
    Column({ type: "text" }),
    __metadata("design:type", String)
], CommunityNotice.prototype, "content", void 0);
__decorate([
    Column({ type: "timestamp", nullable: true }),
    __metadata("design:type", Date)
], CommunityNotice.prototype, "publishedAt", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "authorId" }),
    __metadata("design:type", User)
], CommunityNotice.prototype, "author", void 0);
__decorate([
    ManyToOne(() => Property, { nullable: true }),
    JoinColumn({ name: "propertyId" }),
    __metadata("design:type", Property)
], CommunityNotice.prototype, "property", void 0);
CommunityNotice = __decorate([
    Entity("community_notices")
], CommunityNotice);
export { CommunityNotice };
//# sourceMappingURL=CommunityNotice.js.map