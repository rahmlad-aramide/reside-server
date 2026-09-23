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
import { InspectionRoom } from "./InspectionRoom.js";
let InspectionPhoto = class InspectionPhoto extends BaseEntity {
    roomId;
    url;
    key;
    room;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], InspectionPhoto.prototype, "roomId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], InspectionPhoto.prototype, "url", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], InspectionPhoto.prototype, "key", void 0);
__decorate([
    ManyToOne(() => InspectionRoom, { onDelete: "CASCADE" }),
    JoinColumn({ name: "roomId" }),
    __metadata("design:type", InspectionRoom)
], InspectionPhoto.prototype, "room", void 0);
InspectionPhoto = __decorate([
    Entity("inspection_photos")
], InspectionPhoto);
export { InspectionPhoto };
//# sourceMappingURL=InspectionPhoto.js.map