import { BaseEntity } from "./BaseEntity.ts";
import { Property } from "./Property.ts";
import { User } from "./User.ts";
export declare enum InspectionBookingStatus {
    PENDING = "pending",
    CONFIRMED = "confirmed",
    CANCELLED = "cancelled",
    COMPLETED = "completed"
}
export declare class InspectionBooking extends BaseEntity {
    propertyId: string;
    buyerId: string;
    scheduledAt: Date;
    status: InspectionBookingStatus;
    notes: string;
    property: Property;
    buyer: User;
}
//# sourceMappingURL=InspectionBooking.d.ts.map