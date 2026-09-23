import { ListingAlert } from "../entities/ListingAlert.ts";
export declare const listListingAlertsService: (userId: string) => Promise<ListingAlert[]>;
export declare const createListingAlertService: (userId: string, params: {
    state?: string;
    lga?: string;
    minPrice?: number;
    maxPrice?: number;
    propertyTypes?: string[];
}) => Promise<ListingAlert>;
export declare const updateListingAlertService: (userId: string, id: string, params: Partial<Pick<ListingAlert, "state" | "lga" | "minPrice" | "maxPrice" | "propertyTypes" | "isActive">>) => Promise<ListingAlert | null>;
export declare const deleteListingAlertService: (userId: string, id: string) => Promise<void>;
//# sourceMappingURL=listing-alert.service.d.ts.map