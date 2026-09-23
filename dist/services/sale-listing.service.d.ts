import { SaleListing, SaleListingStatus } from "../entities/SaleListing.ts";
import { PurchaseOffer } from "../entities/PurchaseOffer.ts";
import { Escrow } from "../entities/Escrow.ts";
import { EscrowCondition } from "../entities/EscrowCondition.ts";
import { ClosingTracker, ClosingStep, ClosingStepStatus } from "../entities/ClosingTracker.ts";
import { InspectionBooking } from "../entities/InspectionBooking.ts";
import { ComparableSale } from "../entities/ComparableSale.ts";
export declare const listSaleListingsService: (page: number, limit: number) => Promise<{
    data: SaleListing[];
    total: number;
}>;
export declare const getSaleListingService: (id: string) => Promise<SaleListing>;
export declare const getComparableSalesService: (id: string) => Promise<ComparableSale[]>;
export declare const getMarketValueService: (id: string) => Promise<{
    estimatedValue: number | null;
    currency: string;
}>;
export declare const getAreaInsightsService: (id: string) => Promise<{
    state: string;
    lga: string;
    activeListings: number;
}>;
export declare const createSaleListingService: (sellerId: string, params: {
    propertyId: string;
    askingPrice: number;
    negotiable?: boolean;
    legalDocuments?: {
        type: string;
        url: string;
        key: string;
    }[];
    sellerNote?: string;
}) => Promise<SaleListing>;
export declare const updateSaleListingService: (sellerId: string, id: string, params: Partial<Pick<SaleListing, "askingPrice" | "negotiable" | "legalDocuments" | "sellerNote">>) => Promise<SaleListing | null>;
export declare const deleteSaleListingService: (sellerId: string, id: string) => Promise<void>;
export declare const patchSaleListingStatusService: (sellerId: string, id: string, status: SaleListingStatus) => Promise<SaleListing | null>;
export declare const listSaleListingOffersService: (sellerId: string, id: string, page: number, limit: number) => Promise<{
    data: PurchaseOffer[];
    total: number;
}>;
export declare const moderateSaleListingService: (id: string, status: SaleListingStatus) => Promise<SaleListing | null>;
export declare const createInspectionBookingService: (buyerId: string, saleListingId: string, params: {
    scheduledAt: Date;
    notes?: string;
}) => Promise<InspectionBooking>;
export declare const listInspectionBookingsService: (saleListingId: string, userId: string, userRole: string, page: number, limit: number) => Promise<{
    data: InspectionBooking[];
    total: number;
}>;
export declare const listOffersService: (buyerId: string, page: number, limit: number) => Promise<{
    data: PurchaseOffer[];
    total: number;
}>;
export declare const getOfferService: (id: string) => Promise<PurchaseOffer>;
export declare const createOfferService: (buyerId: string, saleListingId: string, params: {
    offerAmount: number;
    message?: string;
    expiresAt?: Date;
}) => Promise<PurchaseOffer>;
export declare const withdrawOfferService: (buyerId: string, id: string) => Promise<PurchaseOffer | null>;
export declare const acceptOfferService: (sellerId: string, id: string) => Promise<PurchaseOffer | null>;
export declare const rejectOfferService: (sellerId: string, id: string) => Promise<PurchaseOffer | null>;
export declare const counterOfferService: (sellerId: string, id: string, counterAmount: number) => Promise<PurchaseOffer | null>;
export declare const getEscrowService: (offerId: string) => Promise<Escrow>;
export declare const depositEscrowService: (buyerId: string, offerId: string, amount: number) => Promise<Escrow>;
export declare const releaseEscrowService: (sellerId: string, offerId: string) => Promise<Escrow | null>;
export declare const getEscrowConditionsService: (offerId: string) => Promise<EscrowCondition[]>;
export declare const updateEscrowConditionService: (offerId: string, conditionId: string, isMet: boolean) => Promise<EscrowCondition | null>;
export declare const getClosingTrackerService: (offerId: string) => Promise<ClosingTracker[]>;
export declare const updateClosingStepService: (offerId: string, step: ClosingStep, params: {
    status: ClosingStepStatus;
    notes?: string;
}) => Promise<ClosingTracker | null>;
//# sourceMappingURL=sale-listing.service.d.ts.map