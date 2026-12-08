import path from "node:path";
import { fileURLToPath } from "node:url";
import "reflect-metadata";
import { DataSource } from "typeorm";
import env from "./config/environment/index.ts";
import { User } from "./entities/User.ts";
import { RefreshToken } from "./entities/RefreshToken.ts";
import { EmploymentProfile } from "./entities/EmploymentProfile.ts";
import { Property } from "./entities/Property.ts";
import { PropertyPhoto } from "./entities/PropertyPhoto.ts";
import { FloorPlan } from "./entities/FloorPlan.ts";
import { PriceHistory } from "./entities/PriceHistory.ts";
import { PropertyUnit } from "./entities/PropertyUnit.ts";
import { KycApplication } from "./entities/KycApplication.ts";
import { Favourite } from "./entities/Favourite.ts";
import { WaitlistEntry } from "./entities/WaitlistEntry.ts";
import { PriceAlert } from "./entities/PriceAlert.ts";
import { Review } from "./entities/Review.ts";
import { Application } from "./entities/Application.ts";
import { ApplicationDocument } from "./entities/ApplicationDocument.ts";
import { Lease } from "./entities/Lease.ts";
import { LeaseSignature } from "./entities/LeaseSignature.ts";
import { RenewalRequest } from "./entities/RenewalRequest.ts";
import { MoveInInspection } from "./entities/MoveInInspection.ts";
import { MoveOutRecord } from "./entities/MoveOutRecord.ts";
import { MoveOutChecklist } from "./entities/MoveOutChecklist.ts";
import { InspectionRoom } from "./entities/InspectionRoom.ts";
import { InspectionPhoto } from "./entities/InspectionPhoto.ts";
import { Payment } from "./entities/Payment.ts";
import { PaymentMethod } from "./entities/PaymentMethod.ts";
import { Autopay } from "./entities/Autopay.ts";
import { Wallet } from "./entities/Wallet.ts";
import { WalletTransaction } from "./entities/WalletTransaction.ts";
import { BankAccount } from "./entities/BankAccount.ts";
import { MaintenanceRequest } from "./entities/MaintenanceRequest.ts";
import { ServiceRequest } from "./entities/ServiceRequest.ts";
import { CommunityNotice } from "./entities/CommunityNotice.ts";
import { AnonymousReport } from "./entities/AnonymousReport.ts";
import { Conversation } from "./entities/Conversation.ts";
import { ConversationParticipant } from "./entities/ConversationParticipant.ts";
import { Message } from "./entities/Message.ts";
import { Notification } from "./entities/Notification.ts";
import { DeviceToken } from "./entities/DeviceToken.ts";
import { AgentAssignment } from "./entities/AgentAssignment.ts";
import { Commission } from "./entities/Commission.ts";
import { Dispute } from "./entities/Dispute.ts";
import { AuditLog } from "./entities/AuditLog.ts";
import { SaleListing } from "./entities/SaleListing.ts";
import { PurchaseOffer } from "./entities/PurchaseOffer.ts";
import { Escrow } from "./entities/Escrow.ts";
import { EscrowCondition } from "./entities/EscrowCondition.ts";
import { ClosingTracker } from "./entities/ClosingTracker.ts";
import { CoOwnershipGroup } from "./entities/CoOwnershipGroup.ts";
import { CoOwnershipMember } from "./entities/CoOwnershipMember.ts";
import { InspectionBooking } from "./entities/InspectionBooking.ts";
import { ListingAlert } from "./entities/ListingAlert.ts";
import { ComparableSale } from "./entities/ComparableSale.ts";
import { Announcement } from "./entities/Announcement.ts";

const here = path.dirname(fileURLToPath(import.meta.url));

// When DATABASE_URL is set (Supabase), use it with SSL.
// Otherwise fall back to individual DB_* vars (local / Docker Postgres).
const connectionOptions = env.DATABASE_URL
  ? { url: env.DATABASE_URL, ssl: { rejectUnauthorized: false } }
  : {
      host: env.DB_HOST!,
      port: env.DB_PORT,
      username: env.DB_USERNAME!,
      password: env.DB_PASSWORD!,
      database: env.DB_NAME!,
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
  migrations: [path.join(here, "migrations", `*.${import.meta.url.endsWith(".ts") ? "ts" : "js"}`)],
  subscribers: [],
});
