/**
 * Local test database: create the schema and load seed data.
 *
 *   npm run db:seed    -> create tables if missing, seed once (skips if already seeded)
 *   npm run db:reset   -> DROP everything, recreate schema, re-seed
 *
 * Refuses to run against anything but a local Postgres (never the hosted DB).
 */
import "reflect-metadata";
import env from "../config/environment/index.ts";
import { AppDataSource } from "../data-source.ts";
import { hashPassword } from "../utils/password.utils.ts";
import { User, UserRole } from "../entities/User.ts";
import { Property, PropertyType, PropertyStatus, PropertyPurpose } from "../entities/Property.ts";
import { Favourite } from "../entities/Favourite.ts";
import { PurchaseOffer, OfferStatus } from "../entities/PurchaseOffer.ts";
import { Escrow, EscrowStatus } from "../entities/Escrow.ts";
import { EscrowCondition } from "../entities/EscrowCondition.ts";
import { ClosingTracker, ClosingStep, ClosingStepStatus } from "../entities/ClosingTracker.ts";
import { CoOwnershipGroup, CoOwnershipStatus } from "../entities/CoOwnershipGroup.ts";
import { CoOwnershipMember, MemberStatus } from "../entities/CoOwnershipMember.ts";
import { Conversation } from "../entities/Conversation.ts";
import { ConversationParticipant } from "../entities/ConversationParticipant.ts";
import { Message } from "../entities/Message.ts";
import { PropertyUnit, UnitType, UnitStatus } from "../entities/PropertyUnit.ts";
import { Application, ApplicationStatus } from "../entities/Application.ts";
import { Lease, LeaseStatus } from "../entities/Lease.ts";
import { Payment, PaymentType, PaymentStatus } from "../entities/Payment.ts";
import { MaintenanceRequest, MaintenanceCategory, MaintenanceStatus } from "../entities/MaintenanceRequest.ts";
import { CommunityNotice } from "../entities/CommunityNotice.ts";
import { Wallet } from "../entities/Wallet.ts";
import { WalletTransaction, WalletTransactionType, WalletTransactionStatus } from "../entities/WalletTransaction.ts";
import { BankAccount } from "../entities/BankAccount.ts";
import { PaymentMethod, PaymentMethodType } from "../entities/PaymentMethod.ts";
import { Autopay, AutopayFrequency } from "../entities/Autopay.ts";
import { Review } from "../entities/Review.ts";
import { SaleListing, SaleListingStatus } from "../entities/SaleListing.ts";
import { ListingAlert } from "../entities/ListingAlert.ts";
import { EmploymentProfile, IncomeRange } from "../entities/EmploymentProfile.ts";
import { ApplicationDocument, ApplicationDocumentType } from "../entities/ApplicationDocument.ts";
import { MoveOutRecord, MoveOutStatus } from "../entities/MoveOutRecord.ts";
import { MoveInInspection, InspectionStatus } from "../entities/MoveInInspection.ts";
import { InspectionRoom, InspectionType } from "../entities/InspectionRoom.ts";
import { InspectionPhoto } from "../entities/InspectionPhoto.ts";
import { ComparableSale } from "../entities/ComparableSale.ts";
import { PropertyPhoto } from "../entities/PropertyPhoto.ts";
import { Commission, CommissionStatus } from "../entities/Commission.ts";
import { AgentAssignment } from "../entities/AgentAssignment.ts";

export const SEED_PASSWORD = "Password123!";

const isLocal = !env.DATABASE_URL && ["localhost", "127.0.0.1"].includes(env.DB_HOST ?? "");
if (!isLocal) {
  console.error("Refusing to run: this script only works against a local DB (DATABASE_URL must be empty and DB_HOST localhost).");
  console.error("Run it via `npm run db:seed` / `npm run db:reset`, which load .env.localdb.");
  process.exit(1);
}

const reset = process.argv.includes("--reset");

const users = [
  { email: "buyer@example.com", firstName: "Ridwan", lastName: "Adeyemi", phone: "+2348011111111", role: UserRole.TENANT },
  { email: "landlord@example.com", firstName: "Ngozi", lastName: "Okoro", phone: "+2348022222222", role: UserRole.LANDLORD },
  { email: "agent@example.com", firstName: "Emeka", lastName: "Obi", phone: "+2348033333333", role: UserRole.AGENT },
  { email: "admin@example.com", firstName: "Admin", lastName: "User", phone: "+2348044444444", role: UserRole.ADMIN },
];

const properties = [
  { title: "2 Storey Building", type: PropertyType.STOREY_BUILDING, address: "Aguda Surulere", lga: "Surulere", state: "Lagos", basePrice: 166000000, purpose: PropertyPurpose.SALE },
  { title: "5 Bedroom Semi Detached Duplex", type: PropertyType.SEMI_DETACHED, address: "Banana Island Road, Ikoyi", lga: "Eti-Osa", state: "Lagos", basePrice: 166000000, purpose: PropertyPurpose.SALE },
  { title: "3 Bedroom Building", type: PropertyType.DETACHED, address: "Aguda Surulere", lga: "Surulere", state: "Lagos", basePrice: 95000000, purpose: PropertyPurpose.SALE },
  { title: "2 Bedroom Fully Furnished Apartment", type: PropertyType.APARTMENT, address: "Maami Island", lga: "Eti-Osa", state: "Lagos", basePrice: 450000000, purpose: PropertyPurpose.RENT },
  { title: "4 Bedroom Terrace", type: PropertyType.TERRACE, address: "Maitama District", lga: "Abuja Municipal", state: "FCT", basePrice: 210000000, purpose: PropertyPurpose.SALE },
  { title: "Luxury Penthouse", type: PropertyType.PENTHOUSE, address: "Wuse 2", lga: "Abuja Municipal", state: "FCT", basePrice: 320000000, purpose: PropertyPurpose.BOTH },
  { title: "3 Bedroom Bungalow", type: PropertyType.BUNGALOW, address: "Bodija Estate", lga: "Ibadan North", state: "Oyo", basePrice: 58000000, purpose: PropertyPurpose.SALE },
  { title: "Studio Apartment", type: PropertyType.STUDIO, address: "Jericho GRA", lga: "Ibadan North", state: "Oyo", basePrice: 120000000, purpose: PropertyPurpose.RENT },
];

async function main() {
  await AppDataSource.initialize();

  if (reset) {
    console.log("Dropping all tables…");
    await AppDataSource.dropDatabase();
  }
  await AppDataSource.synchronize(); // local DB only: build schema straight from the entities

  const userRepo = AppDataSource.getRepository(User);
  if (await userRepo.findOneBy({ email: users[0]!.email })) {
    console.log("Already seeded — nothing to do (use `npm run db:reset` to start over).");
    return AppDataSource.destroy();
  }

  const passwordHash = await hashPassword(SEED_PASSWORD);
  const saved: Record<string, User> = {};
  for (const u of users) {
    saved[u.role] = await userRepo.save(userRepo.create({ ...u, passwordHash, isEmailVerified: true, isPhoneVerified: true, isVerifiedByAdmin: u.role !== UserRole.TENANT }));
  }

  const propRepo = AppDataSource.getRepository(Property);
  const props: Property[] = [];
  for (const p of properties) {
    props.push(await propRepo.save(propRepo.create({
      ...p,
      landlordId: saved[UserRole.LANDLORD]!.id,
      description: `${p.title} in ${p.address}, ${p.state}.`,
      status: p.purpose === PropertyPurpose.RENT ? PropertyStatus.PUBLISHED : PropertyStatus.FOR_SALE,
      totalUnits: 1,
      availableUnits: 1,
      amenities: ["Water supply", "24h electricity", "Security"],
    } as Property)));
  }

  const favRepo = AppDataSource.getRepository(Favourite);
  for (const p of props.slice(0, 4)) {
    await favRepo.save(favRepo.create({ tenantId: saved[UserRole.TENANT]!.id, propertyId: p.id } as Favourite));
  }

  const alertRepo = AppDataSource.getRepository(ListingAlert);
  await alertRepo.save(alertRepo.create({ userId: saved[UserRole.TENANT]!.id, state: "Lagos", lga: "Eti-Osa", minPrice: 150000000, maxPrice: 250000000, propertyTypes: ["semi_detached", "duplex"], titleType: "C of O", channels: ["email"], isActive: true } as ListingAlert));
  await alertRepo.save(alertRepo.create({ userId: saved[UserRole.TENANT]!.id, state: "FCT", minPrice: 100000000, maxPrice: 350000000, channels: ["email", "push"], isActive: true } as ListingAlert));

  const listingRepo = AppDataSource.getRepository(SaleListing);
  const savedListings: SaleListing[] = [];
  let listings = 0;
  for (const p of props.filter((x) => x.purpose !== PropertyPurpose.RENT)) {
    savedListings.push(await listingRepo.save(listingRepo.create({ propertyId: p.id, sellerId: saved[UserRole.LANDLORD]!.id, askingPrice: p.basePrice, status: SaleListingStatus.ACTIVE, negotiable: true, legalDocuments: ["Certificate of Occupancy", "Survey Plan", "Governor's Consent", "Building Plan"].map((type) => ({ type, url: "", key: "" })) } as unknown as SaleListing)));
    listings++;
  }

  // Two accepted offers for the buyer: #1 has funded escrow + tracker progress, #2 awaits a deposit.
  const offerRepo = AppDataSource.getRepository(PurchaseOffer);
  const buyerId = saved[UserRole.TENANT]!.id;
  const sellerId = saved[UserRole.LANDLORD]!.id;
  const mkOffer = async (listing: SaleListing, amount: number) => {
    await listingRepo.update(listing.id, { status: SaleListingStatus.UNDER_OFFER } as never);
    return offerRepo.save(offerRepo.create({ saleListingId: listing.id, buyerId, offerAmount: amount, status: OfferStatus.ACCEPTED, offerType: "Outright Purchase", depositAmount: amount / 10 } as never) as unknown as PurchaseOffer);
  };
  const o1 = await mkOffer(savedListings[1]!, 175000000);
  const o2 = await mkOffer(savedListings[0]!, 160000000);
  const trackerRepo = AppDataSource.getRepository(ClosingTracker);
  for (const o of [o1, o2]) {
    for (const [i, step] of Object.values(ClosingStep).entries()) {
      const status = o === o1 ? (i < 2 ? ClosingStepStatus.COMPLETED : i === 2 ? ClosingStepStatus.IN_PROGRESS : ClosingStepStatus.PENDING) : (i === 0 ? ClosingStepStatus.COMPLETED : ClosingStepStatus.PENDING);
      await trackerRepo.save(trackerRepo.create({ offerId: o.id, step, status, ...(status === ClosingStepStatus.COMPLETED && { completedAt: new Date() }) } as never) as unknown as ClosingTracker);
    }
  }
  const escrowRepo = AppDataSource.getRepository(Escrow);
  const escrow = await escrowRepo.save(escrowRepo.create({ offerId: o1.id, buyerId, sellerId, amount: 17500000, status: EscrowStatus.FUNDED, fundedAt: new Date() } as never) as unknown as Escrow);
  const condRepo = AppDataSource.getRepository(EscrowCondition);
  for (const [i, description] of ["10% Deposit", "Title Verification", "Building Inspection", "Balance Payment", "Title Deed Transfer"].entries()) {
    await condRepo.save(condRepo.create({ escrowId: escrow.id, description, isMet: i === 0, ...(i === 0 && { metAt: new Date() }) } as never) as never);
  }

  const groupRepo = AppDataSource.getRepository(CoOwnershipGroup);
  const group = await groupRepo.save(groupRepo.create({ propertyId: savedListings[1]!.propertyId, name: "Ikoyi Duplex Partners", maxMembers: 4, totalPrice: 175000000, status: CoOwnershipStatus.FORMING, agreement: { structure: "Equal shares (25% each)", exit: "Buyout (any member can buy others out)", management: "Resides manage rental income" } } as never) as unknown as CoOwnershipGroup);
  const memberRepo = AppDataSource.getRepository(CoOwnershipMember);
  for (const [role, st] of [[UserRole.TENANT, MemberStatus.ACTIVE], [UserRole.AGENT, MemberStatus.ACTIVE], [UserRole.LANDLORD, MemberStatus.INVITED]] as const) {
    await memberRepo.save(memberRepo.create({ groupId: group.id, userId: saved[role]!.id, ownershipPercent: 25, contribution: 17500000, status: st } as never) as never);
  }

  const convRepo = AppDataSource.getRepository(Conversation);
  const conv = await convRepo.save(convRepo.create({ lastMessageAt: new Date() } as never) as unknown as Conversation);
  const partRepo = AppDataSource.getRepository(ConversationParticipant);
  for (const u of [saved[UserRole.TENANT]!, saved[UserRole.ADMIN]!]) await partRepo.save(partRepo.create({ conversationId: conv.id, userId: u.id } as never) as never);
  await AppDataSource.getRepository(Message).save(AppDataSource.getRepository(Message).create({ conversationId: conv.id, senderId: saved[UserRole.ADMIN]!.id, content: "Hello Ridwan, I am your legal advisor. Ask me anything about titles, land documents or the buying process.", sentAt: new Date() } as never) as never);

  // ── Tenant data: active lease (amounts in kobo) ──
  const rentProp = props.find((x) => x.purpose === PropertyPurpose.RENT)!;
  const unit = await AppDataSource.getRepository(PropertyUnit).save(AppDataSource.getRepository(PropertyUnit).create({ propertyId: rentProp.id, unitName: "Flat 4A", floor: 4, type: UnitType.TWO_BED, rentAmount: 16600000, status: UnitStatus.OCCUPIED, bedroomCount: 2, bathroomCount: 2, isFurnished: true } as never) as unknown as PropertyUnit);
  const app = await AppDataSource.getRepository(Application).save(AppDataSource.getRepository(Application).create({ tenantId: buyerId, propertyId: rentProp.id, unitId: unit.id, agentId: saved[UserRole.AGENT]!.id, status: ApplicationStatus.APPROVED, step: 4, moveInDate: new Date("2026-04-01"), leaseDurationMonths: 12 } as never) as unknown as Application);
  const lease = await AppDataSource.getRepository(Lease).save(AppDataSource.getRepository(Lease).create({ applicationId: app.id, tenantId: buyerId, propertyId: rentProp.id, unitId: unit.id, landlordId: sellerId, status: LeaseStatus.ACTIVE, startDate: new Date("2026-04-01"), endDate: new Date("2027-03-31"), monthlyRent: 16600000, agreementFee: 8000000, cautionFee: 8000000 } as never) as unknown as Lease);
  const payRepo = AppDataSource.getRepository(Payment);
  const history: [PaymentType, number, string][] = [[PaymentType.AGREEMENT_FEE, 8000000, "2026-03-26"], [PaymentType.RENT, 16600000, "2026-04-02"], [PaymentType.RENT, 16600000, "2026-05-02"], [PaymentType.UTILITY, 1500000, "2026-05-20"], [PaymentType.SERVICE, 2000000, "2026-06-11"]];
  for (const [i, [type, amount, d]] of history.entries()) {
    await payRepo.save(payRepo.create({ tenantId: buyerId, leaseId: lease.id, type, amount, status: PaymentStatus.SUCCESS, paystackReference: `seed_ref_${i}`, idempotencyKey: `seed_idem_${i}`, paidAt: new Date(d) } as never) as never);
  }
  const mRepo = AppDataSource.getRepository(MaintenanceRequest);
  for (const [cat, desc, st] of [[MaintenanceCategory.STRUCTURAL, "Broken balcony tiles", MaintenanceStatus.RESOLVED], [MaintenanceCategory.PLUMBING, "Kitchen sink tap is dripping", MaintenanceStatus.SUBMITTED], [MaintenanceCategory.ELECTRICAL, "Socket in the bedroom sparks", MaintenanceStatus.RESOLVED]] as const) {
    await mRepo.save(mRepo.create({ tenantId: buyerId, propertyId: rentProp.id, category: cat, description: desc, status: st, photoUrls: [] } as never) as never);
  }
  const nRepo = AppDataSource.getRepository(CommunityNotice);
  for (const [category, title, content] of [["Event", "Resident weekly meeting", "Weekly meeting at Pa John compound. 12PM March 30 2026"], ["Info", "Pool Maintenance", "Weekly meeting at Pa John compound. 12PM March 30 2026"], ["Newsletter", "How to avoid gas explosion", "Weekly meeting at Pa John compound. 12PM March 30 2026"], ["Urgent", "Power Outrage tonight", "Weekly meeting at Pa John compound. 12PM March 30 2026"]] as const) {
    await nRepo.save(nRepo.create({ authorId: sellerId, propertyId: rentProp.id, category, title, content, publishedAt: new Date() } as never) as never);
  }
  const wallet = await AppDataSource.getRepository(Wallet).save(AppDataSource.getRepository(Wallet).create({ userId: buyerId, balance: 1600000, totalDeposited: 1600000, totalSpent: 0, autoSaveForRent: true, interestInvestment: false, lowBalanceAlertThreshold: 500000 } as never) as unknown as Wallet);
  const wtRepo = AppDataSource.getRepository(WalletTransaction);
  for (const [i, d] of ["2026-03-26", "2026-03-27", "2026-03-28"].entries()) {
    await wtRepo.save(wtRepo.create({ walletId: wallet.id, type: WalletTransactionType.DEPOSIT, amount: 533333, balanceBefore: 0, balanceAfter: 0, reference: `seed_wt_${i}`, status: WalletTransactionStatus.SUCCESS, description: "Wallet top up", createdAt: new Date(d) } as never) as never);
  }
  const bRepo = AppDataSource.getRepository(BankAccount);
  await bRepo.save(bRepo.create({ userId: buyerId, accountNumber: "0123458082", bankName: "GTBank", bankCode: "058", accountName: "Ridwan Adeyemi", isDefault: true, isVerified: true } as never) as never);
  await bRepo.save(bRepo.create({ userId: buyerId, accountNumber: "0123458082", bankName: "Zenith Bank", bankCode: "057", accountName: "Ridwan Adeyemi", isDefault: false, isVerified: true } as never) as never);

  const pm = await AppDataSource.getRepository(PaymentMethod).save(AppDataSource.getRepository(PaymentMethod).create({ userId: buyerId, type: PaymentMethodType.CARD, bankName: "GTBank", paystackToken: "seed_token", last4: "4242", isDefault: true } as never) as unknown as PaymentMethod);
  await AppDataSource.getRepository(Autopay).save(AppDataSource.getRepository(Autopay).create({ tenantId: buyerId, leaseId: lease.id, frequency: AutopayFrequency.MONTHLY, preferredDay: 1, paymentMethodId: pm.id, smsReminders: true, isActive: true } as never) as never);

  // Rentals open for applications: available units + a couple of reviews
  const unitRepo = AppDataSource.getRepository(PropertyUnit);
  for (const p of props.filter((x) => x.purpose === PropertyPurpose.RENT && x.id !== rentProp.id)) {
    await unitRepo.save(unitRepo.create({ propertyId: p.id, unitName: "Unit 2B", floor: 2, type: UnitType.ONE_BED, rentAmount: Math.round(Number(p.basePrice) / 12), status: UnitStatus.AVAILABLE, bedroomCount: 1, bathroomCount: 1, isFurnished: true } as never) as never);
  }
  const revRepo = AppDataSource.getRepository(Review);
  await revRepo.save(revRepo.create({ tenantId: buyerId, propertyId: rentProp.id, rating: 5, content: "Landlord responds to every maintenance request within 24 hours. The estate is extremely quiet.", isVerified: true } as never) as never);

  // ── Landlord demo data: a rent roll with paid / overdue / expiring / expired leases ──
  const now = new Date();
  const days = (n: number) => new Date(now.getTime() + n * 864e5);
  const svg = (label: string, color: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='480' height='320'><rect width='480' height='320' fill='${color}'/><text x='240' y='170' font-size='28' fill='white' text-anchor='middle' font-family='sans-serif'>${label}</text></svg>`)}`;
  const mkUser = (email: string, firstName: string, lastName: string, phone: string) =>
    userRepo.save(userRepo.create({ email, firstName, lastName, phone, role: UserRole.TENANT, passwordHash, isEmailVerified: true, isPhoneVerified: true } as never) as unknown as User);
  const appRepo = AppDataSource.getRepository(Application);
  const leaseRepo = AppDataSource.getRepository(Lease);
  const monthlyRent = 8000000;
  const roster: { u: [string, string, string, string]; unit: string; start: number; end: number; status: LeaseStatus; paidThisMonth: boolean }[] = [
    { u: ["chinedu@example.com", "Chinedu", "Okafor", "+2348031000001"], unit: "Flat 1A", start: -120, end: 200, status: LeaseStatus.ACTIVE, paidThisMonth: true },
    { u: ["amaka@example.com", "Amaka", "Eze", "+2348031000002"], unit: "Flat 2B", start: -325, end: 40, status: LeaseStatus.ACTIVE, paidThisMonth: true },
    { u: ["tunde@example.com", "Tunde", "Bakare", "+2348031000003"], unit: "Flat 3C", start: -215, end: 150, status: LeaseStatus.ACTIVE, paidThisMonth: false },
    { u: ["halima@example.com", "Halima", "Sani", "+2348031000004"], unit: "Flat 5D", start: -295, end: 70, status: LeaseStatus.ACTIVE, paidThisMonth: false },
    { u: ["segun@example.com", "Segun", "Adebayo", "+2348031000005"], unit: "Flat 6E", start: -380, end: -15, status: LeaseStatus.EXPIRED, paidThisMonth: false },
  ];
  const rosterLeases: Lease[] = [];
  let ref = 0;
  for (const r of roster) {
    const t = await mkUser(...r.u);
    const un = await unitRepo.save(unitRepo.create({ propertyId: rentProp.id, unitName: r.unit, floor: Number(r.unit[5] === "A" ? 1 : 2), type: UnitType.TWO_BED, rentAmount: monthlyRent, status: r.status === LeaseStatus.ACTIVE ? UnitStatus.OCCUPIED : UnitStatus.AVAILABLE, bedroomCount: 2, bathroomCount: 2, isFurnished: false } as never) as unknown as PropertyUnit);
    const ap = await appRepo.save(appRepo.create({ tenantId: t.id, propertyId: rentProp.id, unitId: un.id, agentId: saved[UserRole.AGENT]!.id, status: ApplicationStatus.APPROVED, step: 4, moveInDate: days(r.start), leaseDurationMonths: 12 } as never) as unknown as Application);
    const l = await leaseRepo.save(leaseRepo.create({ applicationId: ap.id, tenantId: t.id, propertyId: rentProp.id, unitId: un.id, landlordId: sellerId, status: r.status, startDate: days(r.start), endDate: days(r.end), monthlyRent, agreementFee: 4000000, cautionFee: 4000000 } as never) as unknown as Lease);
    rosterLeases.push(l);
    // last month's rent for everyone; this month's only for those who have paid
    await payRepo.save(payRepo.create({ tenantId: t.id, leaseId: l.id, type: PaymentType.RENT, amount: monthlyRent, status: PaymentStatus.SUCCESS, paystackReference: `seed_r${ref}`, idempotencyKey: `seed_ri${ref++}`, paidAt: new Date(now.getFullYear(), now.getMonth() - 1, 3) } as never) as never);
    if (r.paidThisMonth) await payRepo.save(payRepo.create({ tenantId: t.id, leaseId: l.id, type: PaymentType.RENT, amount: monthlyRent, status: PaymentStatus.SUCCESS, paystackReference: `seed_r${ref}`, idempotencyKey: `seed_ri${ref++}`, paidAt: new Date(now.getFullYear(), now.getMonth(), 1, 9) } as never) as never);
  }

  // Move-out comparison for the expired lease (Segun)
  const outLease = rosterLeases[4]!;
  await AppDataSource.getRepository(MoveOutRecord).save(AppDataSource.getRepository(MoveOutRecord).create({ leaseId: outLease.id, status: MoveOutStatus.INSPECTION_DONE, landlordNote: "Minor scratches on the living room wall.", scheduledInspectionDate: days(-10), refundEstimate: 3600000 } as never) as never);
  const moveIn = await AppDataSource.getRepository(MoveInInspection).save(AppDataSource.getRepository(MoveInInspection).create({ leaseId: outLease.id, status: InspectionStatus.COMPLETED, completedAt: days(-380) } as never) as unknown as MoveInInspection);
  const outRec = (await AppDataSource.getRepository(MoveOutRecord).findOneBy({ leaseId: outLease.id }))!;
  const roomRepo = AppDataSource.getRepository(InspectionRoom);
  const photoRepo = AppDataSource.getRepository(InspectionPhoto);
  for (const [name, inNote, outNote, damaged] of [["Living Room", "Excellent, clean and well maintained", "Good, minor wall scratches", true], ["Bedroom", "Excellent, clean and well maintained", "Excellent, clean and well maintained", false], ["Bathroom", "Excellent, clean and well maintained", "Excellent, clean and well maintained", false]] as const) {
    for (const [type, owner, note] of [[InspectionType.MOVE_IN, moveIn.id, inNote], [InspectionType.MOVE_OUT, outRec.id, outNote]] as const) {
      const room = await roomRepo.save(roomRepo.create({ inspectionId: owner, inspectionType: type, name, notes: note, isComplete: true } as never) as unknown as InspectionRoom);
      await photoRepo.save(photoRepo.create({ roomId: room.id, url: svg(`${name} (${type === InspectionType.MOVE_IN ? "move-in" : "move-out"})`, type === InspectionType.MOVE_IN ? "#3f7d58" : damaged ? "#b5532f" : "#2f6d86"), key: `seed/${name}-${type}` } as never) as never);
    }
  }

  // Pending applications to review (on the available "Unit 2B" of the other rentals)
  const openUnits = await unitRepo.find({ where: { status: UnitStatus.AVAILABLE, unitName: "Unit 2B" } });
  const applicants: [string, string, string, string, string, string, IncomeRange][] = [
    ["chisom@example.com", "Chisom", "Eze", "+2348100123456", "Nike Art Gallery", "Art Director", IncomeRange.FROM_500K_TO_1M],
    ["ifeanyi@example.com", "Ifeanyi", "Obi", "+2348100123457", "Zenith Bank", "Relationship Manager", IncomeRange.FROM_1M_TO_5M],
    ["bola@example.com", "Bola", "Ajayi", "+2348100123458", "Freelance", "Graphic Designer", IncomeRange.FROM_100K_TO_500K],
  ];
  for (const [i, [email, fn, ln, phone, employerName, jobTitle, incomeRange]] of applicants.entries()) {
    const t = await mkUser(email, fn, ln, phone);
    await AppDataSource.getRepository(EmploymentProfile).save(AppDataSource.getRepository(EmploymentProfile).create({ userId: t.id, employerName, jobTitle, incomeRange } as never) as never);
    const unitX = openUnits[i % openUnits.length]!;
    const ap = await appRepo.save(appRepo.create({ tenantId: t.id, propertyId: unitX.propertyId, unitId: unitX.id, status: ApplicationStatus.SUBMITTED, step: 2, moveInDate: days(30 + i * 5), leaseDurationMonths: 12, reason: "Close to work and the building is quiet." } as never) as unknown as Application);
    const docRepo2 = AppDataSource.getRepository(ApplicationDocument);
    for (const type of [ApplicationDocumentType.GOV_ID, ApplicationDocumentType.INCOME_PROOF, ApplicationDocumentType.HEADSHOT]) {
      await docRepo2.save(docRepo2.create({ applicationId: ap.id, type, url: svg(type, "#555"), key: `seed/${ap.id}-${type}` } as never) as never);
    }
  }

  // A few landlord <-> tenant chats
  for (const [i, [name, text]] of ([["chinedu@example.com", "Good morning, the prepaid meter is at the back of the building."], ["tunde@example.com", "I will pay rent by Friday, thank you for waiting."], ["amaka@example.com", "Please can the carpenter come this week?"]] as const).entries()) {
    const tu = await userRepo.findOneByOrFail({ email: name });
    const c = await convRepo.save(convRepo.create({ lastMessageAt: days(-i) } as never) as unknown as Conversation);
    for (const uu of [saved[UserRole.LANDLORD]!, tu]) await partRepo.save(partRepo.create({ conversationId: c.id, userId: uu.id } as never) as never);
    await AppDataSource.getRepository(Message).save(AppDataSource.getRepository(Message).create({ conversationId: c.id, senderId: tu.id, content: text, sentAt: days(-i) } as never) as never);
  }
  await nRepo.save(nRepo.create({ authorId: sellerId, propertyId: rentProp.id, category: "Urgent", title: "Scheduled maintenance: water system", content: "Water will be shut off from 9am to 1pm on the 15th for routine maintenance.", publishedAt: now } as never) as never);

  // ── Seller demo data: comparable sales, competing offers, a sold listing, photos ──
  const compRepo = AppDataSource.getRepository(ComparableSale);
  const comps: [string, string, string, string, number, number, number][] = [
    ["5 Glover Street, Aguda", "Surulere", "Lagos", "storey_building", 180000000, 4, 310],
    ["12 Bode Thomas Road", "Surulere", "Lagos", "detached", 152000000, 3, 280],
    ["7 Adeniran Ogunsanya", "Surulere", "Lagos", "storey_building", 171000000, 4, 330],
    ["22 Banana Island Road", "Eti-Osa", "Lagos", "semi_detached", 520000000, 5, 520],
    ["9 Admiralty Way, Lekki", "Eti-Osa", "Lagos", "semi_detached", 480000000, 5, 480],
    ["4 Gana Street, Maitama", "Abuja Municipal", "FCT", "terrace", 300000000, 4, 360],
    ["15 Bodija Estate", "Ibadan North", "Oyo", "bungalow", 62000000, 3, 400],
  ];
  for (const [i, [address, lga, state, propertyType, salePrice, bedroomCount, areaSqm]] of comps.entries()) {
    await compRepo.save(compRepo.create({ address, lga, state, latitude: 6.5 + i / 100, longitude: 3.3 + i / 100, propertyType, salePrice, soldAt: days(-30 * (i + 2)), bedroomCount, areaSqm } as never) as never);
  }
  const bidders = [await mkUser("blessing@example.com", "Okolo", "Blessing", "+2348041000001"), await mkUser("emeka@example.com", "Emeka", "Obi", "+2348041000002")];
  const offRepo = AppDataSource.getRepository(PurchaseOffer);
  const bid = (listing: SaleListing, buyer: User, amount: number, offerType: string, closeIn: number, deposit: number, message: string) =>
    offRepo.save(offRepo.create({ saleListingId: listing.id, buyerId: buyer.id, offerAmount: amount, status: OfferStatus.PENDING, offerType, preferredClosing: days(closeIn).toISOString().slice(0, 10), depositAmount: deposit, message, expiresAt: days(14) } as never) as never);
  await bid(savedListings[0]!, bidders[0]!, 166000000, "Outright Purchase", 30, 16600000, "Flexible on closing date.");
  await bid(savedListings[0]!, bidders[1]!, 158000000, "Mortgage", 60, 15800000, "Subject to mortgage approval.");
  await bid(savedListings[0]!, saved[UserRole.TENANT]!, 150000000, "Instalment Plan", 90, 15000000, "Can start immediately.");
  await bid(savedListings[1]!, bidders[0]!, 170000000, "Outright Purchase", 45, 17000000, "Cash buyer.");
  // A sold listing (archive)
  const soldListing = savedListings[4]!;
  await AppDataSource.getRepository(SaleListing).update(soldListing.id, { status: SaleListingStatus.SOLD } as never);
  const soldOffer = await offRepo.save(offRepo.create({ saleListingId: soldListing.id, buyerId: bidders[1]!.id, offerAmount: 305000000, status: OfferStatus.ACCEPTED, offerType: "Outright Purchase", depositAmount: 30500000 } as never) as unknown as PurchaseOffer);
  for (const step of Object.values(ClosingStep)) await trackerRepo.save(trackerRepo.create({ offerId: soldOffer.id, step, status: ClosingStepStatus.COMPLETED, completedAt: days(-5) } as never) as unknown as ClosingTracker);
  // Photos for the listed properties
  const phRepo = AppDataSource.getRepository(PropertyPhoto);
  for (const l of savedListings.slice(0, 4)) {
    for (const [i, [room, color]] of [["Living Room", "#8a5a44"], ["Bedroom", "#4a6a8a"], ["Kitchen", "#5a7a4a"], ["Balcony", "#7a4a6a"]].entries()) {
      await phRepo.save(phRepo.create({ propertyId: l.propertyId, url: svg(room!, color!), key: `seed/${l.propertyId}-${i}`, order: i, caption: room } as never) as never);
    }
  }

  // ── Agent demo data: assignments and commissions on the leases the agent brought in ──
  const agentId = saved[UserRole.AGENT]!.id;
  const asgRepo = AppDataSource.getRepository(AgentAssignment);
  const comRepo = AppDataSource.getRepository(Commission);
  const agentLeases = [...rosterLeases, lease];
  for (const l of agentLeases) await asgRepo.save(asgRepo.create({ agentId, applicationId: l.applicationId, assignedAt: days(-60) } as never) as never);
  for (const [i, l] of agentLeases.entries()) {
    const paid = i !== 0;
    const created = new Date(now.getFullYear(), now.getMonth() - i, 5);
    await comRepo.save(comRepo.create({ agentId, leaseId: l.id, amount: Math.round(Number(l.agreementFee) / 2), status: paid ? CommissionStatus.PAID : CommissionStatus.PENDING, ...(paid && { paidAt: created }), createdAt: created } as never) as never);
  }

  console.log(`Seeded ${listings} sale listings, ${users.length} users, ${props.length} properties, 4 favourites, 2 listing alerts, 2 accepted offers (1 with funded escrow), plus a landlord rent roll (5 leases, 3 pending applications, 1 move-out), plus seller data (comparable sales, 4 pending offers, 1 sold listing, photos), plus agent data (assignments, commissions).`);
  console.log(`All seed users use password: ${SEED_PASSWORD}`);
  await AppDataSource.destroy();
}

main().catch(async (e) => {
  console.error(e);
  if (AppDataSource.isInitialized) await AppDataSource.destroy();
  process.exit(1);
});
