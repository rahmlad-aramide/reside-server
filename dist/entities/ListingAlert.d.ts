import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
export declare class ListingAlert extends BaseEntity {
    userId: string;
    state: string;
    lga: string;
    minPrice: number;
    maxPrice: number;
    propertyTypes: string[];
    isActive: boolean;
    user: User;
}
//# sourceMappingURL=ListingAlert.d.ts.map