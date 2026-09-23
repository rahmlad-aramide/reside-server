import { Favourite } from "../entities/Favourite.ts";
import { WaitlistEntry } from "../entities/WaitlistEntry.ts";
import { PriceAlert } from "../entities/PriceAlert.ts";
import { Review } from "../entities/Review.ts";
import { ServiceRequest, ServiceType, ServiceStatus } from "../entities/ServiceRequest.ts";
export declare const listFavouritesService: (tenantId: string, page: number, limit: number) => Promise<{
    data: Favourite[];
    total: number;
}>;
export declare const addFavouriteService: (tenantId: string, propertyId: string) => Promise<Favourite>;
export declare const removeFavouriteService: (tenantId: string, propertyId: string) => Promise<void>;
export declare const getWaitlistEntryService: (tenantId: string, propertyId: string) => Promise<WaitlistEntry>;
export declare const joinWaitlistService: (tenantId: string, propertyId: string) => Promise<WaitlistEntry>;
export declare const leaveWaitlistService: (tenantId: string, propertyId: string) => Promise<void>;
export declare const listPropertyWaitlistService: (propertyId: string, landlordId: string) => Promise<WaitlistEntry[]>;
export declare const listPriceAlertsService: (tenantId: string) => Promise<PriceAlert[]>;
export declare const createPriceAlertService: (tenantId: string, params: {
    propertyId: string;
    targetPrice?: number | undefined;
}) => Promise<PriceAlert>;
export declare const deletePriceAlertService: (id: string, tenantId: string) => Promise<void>;
export declare const listReviewsService: (propertyId: string, page: number, limit: number) => Promise<{
    data: Review[];
    total: number;
    avgRating: number | null;
}>;
export declare const createReviewService: (tenantId: string, propertyId: string, params: {
    rating: number;
    content?: string | undefined;
}) => Promise<Review>;
export declare const updateReviewService: (tenantId: string, propertyId: string, reviewId: string, params: {
    rating?: number | undefined;
    content?: string | undefined;
}) => Promise<Review | null>;
export declare const deleteReviewService: (tenantId: string, propertyId: string, reviewId: string, isAdmin: boolean) => Promise<void>;
export declare const listServiceTypesService: () => {
    type: ServiceType;
}[];
export declare const createServiceRequestService: (tenantId: string, params: {
    type: ServiceType;
    description: string;
}) => Promise<ServiceRequest>;
export declare const listServiceRequestsService: (tenantId: string, page: number, limit: number) => Promise<{
    data: ServiceRequest[];
    total: number;
}>;
export declare const getServiceRequestService: (id: string, userId: string, isAdmin: boolean) => Promise<ServiceRequest>;
export declare const patchServiceStatusService: (id: string, status: ServiceStatus) => Promise<ServiceRequest | null>;
//# sourceMappingURL=tenant-ux.service.d.ts.map