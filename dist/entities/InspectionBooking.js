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
import { Property } from "./Property.js";
import { User } from "./User.js";
export var InspectionBookingStatus;
(function (InspectionBookingStatus) {
    InspectionBookingStatus["PENDING"] = "pending";
    InspectionBookingStatus["CONFIRMED"] = "confirmed";
    InspectionBookingStatus["CANCELLED"] = "cancelled";
    InspectionBookingStatus["COMPLETED"] = "completed";
})(InspectionBookingStatus || (InspectionBookingStatus = {}));
let InspectionBooking = class InspectionBooking extends BaseEntity {
    propertyId;
    buyerId;
    scheduledAt;
    status;
    notes;
    property;
    buyer;
};
__decorate([
    Column(),
    __metadata("design:type", String)
], InspectionBooking.prototype, "propertyId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], InspectionBooking.prototype, "buyerId", void 0);
__decorate([
    Column({ type: "timestamp" }),
    __metadata("design:type", Date)
], InspectionBooking.prototype, "scheduledAt", void 0);
__decorate([
    Column({ type: "enum", enum: InspectionBookingStatus, default: InspectionBookingStatus.PENDING }),
    __metadata("design:type", String)
], InspectionBooking.prototype, "status", void 0);
__decorate([
    Column({ type: "text", nullable: true }),
    __metadata("design:type", String)
], InspectionBooking.prototype, "notes", void 0);
__decorate([
    ManyToOne(() => Property),
    JoinColumn({ name: "propertyId" }),
    __metadata("design:type", Property)
], InspectionBooking.prototype, "property", void 0);
__decorate([
    ManyToOne(() => User),
    JoinColumn({ name: "buyerId" }),
    __metadata("design:type", User)
], InspectionBooking.prototype, "buyer", void 0);
InspectionBooking = __decorate([
    Entity("inspection_bookings")
], InspectionBooking);
export { InspectionBooking };
//# sourceMappingURL=InspectionBooking.js.map