import "reflect-metadata";
import { DataSource } from "typeorm";
import env from "./config/environment/index.js";
import { User } from "./entities/User.js";
import { RefreshToken } from "./entities/RefreshToken.js";
import { EmploymentProfile } from "./entities/EmploymentProfile.js";
import { Property } from "./entities/Property.js";
import { PropertyPhoto } from "./entities/PropertyPhoto.js";
import { FloorPlan } from "./entities/FloorPlan.js";
import { PriceHistory } from "./entities/PriceHistory.js";
import { PropertyUnit } from "./entities/PropertyUnit.js";
import { KycApplication } from "./entities/KycApplication.js";
import { Favourite } from "./entities/Favourite.js";
import { WaitlistEntry } from "./entities/WaitlistEntry.js";
import { PriceAlert } from "./entities/PriceAlert.js";
import { Review } from "./entities/Review.js";
import { Application } from "./entities/Application.js";
import { ApplicationDocument } from "./entities/ApplicationDocument.js";
import { Lease } from "./entities/Lease.js";
import { LeaseSignature } from "./entities/LeaseSignature.js";
import { RenewalRequest } from "./entities/RenewalRequest.js";
import { MoveInInspection } from "./entities/MoveInInspection.js";
import { MoveOutRecord } from "./entities/MoveOutRecord.js";
import { MoveOutChecklist } from "./entities/MoveOutChecklist.js";
import { InspectionRoom } from "./entities/InspectionRoom.js";
import { InspectionPhoto } from "./entities/InspectionPhoto.js";
import { Payment } from "./entities/Payment.js";
import { PaymentMethod } from "./entities/PaymentMethod.js";
import { Autopay } from "./entities/Autopay.js";
import { Wallet } from "./entities/Wallet.js";
import { WalletTransaction } from "./entities/WalletTransaction.js";
import { BankAccount } from "./entities/BankAccount.js";
import { MaintenanceRequest } from "./entities/MaintenanceRequest.js";
import { ServiceRequest } from "./entities/ServiceRequest.js";
import { CommunityNotice } from "./entities/CommunityNotice.js";
import { AnonymousReport } from "./entities/AnonymousReport.js";
import { Conversation } from "./entities/Conversation.js";
import { ConversationParticipant } from "./entities/ConversationParticipant.js";
import { Message } from "./entities/Message.js";
import { Notification } from "./entities/Notification.js";
import { DeviceToken } from "./entities/DeviceToken.js";
import { AgentAssignment } from "./entities/AgentAssignment.js";
import { Commission } from "./entities/Commission.js";
import { Dispute } from "./entities/Dispute.js";
import { AuditLog } from "./entities/AuditLog.js";
import { SaleListing } from "./entities/SaleListing.js";
import { PurchaseOffer } from "./entities/PurchaseOffer.js";
import { Escrow } from "./entities/Escrow.js";
import { EscrowCondition } from "./entities/EscrowCondition.js";
import { ClosingTracker } from "./entities/ClosingTracker.js";
import { CoOwnershipGroup } from "./entities/CoOwnershipGroup.js";
import { CoOwnershipMember } from "./entities/CoOwnershipMember.js";
import { InspectionBooking } from "./entities/InspectionBooking.js";
import { ListingAlert } from "./entities/ListingAlert.js";
import { ComparableSale } from "./entities/ComparableSale.js";
import { Announcement } from "./entities/Announcement.js";
// When DATABASE_URL is set (Supabase), use it with SSL.
// Otherwise fall back to individual DB_* vars (local / Docker Postgres).
const connectionOptions = env.DATABASE_URL
    ? { url: env.DATABASE_URL, ssl: { rejectUnauthorized: false } }
    : {
        host: env.DB_HOST,
        port: env.DB_PORT,
        username: env.DB_USERNAME,
        password: env.DB_PASSWORD,
        database: env.DB_NAME,
        ssl: env.DB_SSL ? { rejectUnauthorized: false } : false,
    };
export const AppDataSource = new DataSource({
    type: "postgres",
    ...connectionOptions,
    synchronize: false,
    logging: env.ENVIRONMENT === "development",
    entities: [
        User,
        RefreshToken,
        EmploymentProfile,
        Property,
        PropertyPhoto,
        FloorPlan,
        PriceHistory,
        PropertyUnit,
        KycApplication,
        Favourite,
        WaitlistEntry,
        PriceAlert,
        Review,
        Application,
        ApplicationDocument,
        Lease,
        LeaseSignature,
        RenewalRequest,
        MoveInInspection,
        MoveOutRecord,
        MoveOutChecklist,
        InspectionRoom,
        InspectionPhoto,
        Payment,
        PaymentMethod,
        Autopay,
        Wallet,
        WalletTransaction,
        BankAccount,
        MaintenanceRequest,
        ServiceRequest,
        CommunityNotice,
        AnonymousReport,
        Conversation,
        ConversationParticipant,
        Message,
        Notification,
        DeviceToken,
        AgentAssignment,
        Commission,
        Dispute,
        AuditLog,
        SaleListing,
        PurchaseOffer,
        Escrow,
        EscrowCondition,
        ClosingTracker,
        CoOwnershipGroup,
        CoOwnershipMember,
        InspectionBooking,
        ListingAlert,
        ComparableSale,
        Announcement,
    ],
    migrations: ["src/migrations/*.ts"],
    subscribers: [],
});
//# sourceMappingURL=data-source.js.map