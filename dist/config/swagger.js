import swaggerJsdoc from "swagger-jsdoc";
const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Reside API",
            version: "1.0.0",
            description: "Nigerian property rental, buying, and selling platform. Money values are always in **kobo** (1 NGN = 100 kobo).",
            contact: { name: "Rahmlad Solutions" },
        },
        servers: [{ url: "/v1", description: "API v1" }],
        components: {
            securitySchemes: {
                BearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                    description: "Access token from /auth/login or /auth/register. Expires in 15 minutes.",
                },
            },
            schemas: {
                // ── Generic envelopes ──────────────────────────────────────────────
                SuccessResponse: {
                    type: "object",
                    properties: {
                        status: { type: "integer", example: 200 },
                        message: { type: "string", example: "Success" },
                        data: { description: "Payload — shape varies by endpoint" },
                    },
                },
                PaginatedResponse: {
                    type: "object",
                    properties: {
                        status: { type: "integer", example: 200 },
                        message: { type: "string" },
                        data: { type: "array", items: {} },
                        meta: {
                            type: "object",
                            properties: {
                                page: { type: "integer", example: 1 },
                                limit: { type: "integer", example: 20 },
                                total: { type: "integer", example: 100 },
                            },
                        },
                    },
                },
                ErrorResponse: {
                    type: "object",
                    properties: {
                        status: { type: "integer", example: 400 },
                        message: { type: "string", example: "Validation error" },
                        data: { nullable: true, example: null },
                    },
                },
                ValidationErrorResponse: {
                    type: "object",
                    properties: {
                        status: { type: "integer", example: 422 },
                        message: { type: "string", example: "Validation failed" },
                        data: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    field: { type: "string", example: "email" },
                                    message: { type: "string", example: '"email" must be a valid email' },
                                },
                            },
                        },
                    },
                },
                // ── User ──────────────────────────────────────────────────────────
                UserRole: {
                    type: "string",
                    enum: ["tenant", "landlord", "agent", "admin"],
                },
                User: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        email: { type: "string", format: "email" },
                        phone: { type: "string", nullable: true, example: "+2348012345678" },
                        firstName: { type: "string", example: "Amara" },
                        lastName: { type: "string", example: "Okafor" },
                        role: { $ref: "#/components/schemas/UserRole" },
                        isEmailVerified: { type: "boolean" },
                        isPhoneVerified: { type: "boolean" },
                        isVerifiedByAdmin: { type: "boolean" },
                        isBanned: { type: "boolean" },
                        avatarUrl: { type: "string", nullable: true, format: "uri" },
                        bio: { type: "string", nullable: true },
                        oauthProvider: { type: "string", nullable: true },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" },
                    },
                },
                PublicUser: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        firstName: { type: "string" },
                        lastName: { type: "string" },
                        avatarUrl: { type: "string", nullable: true },
                        bio: { type: "string", nullable: true },
                        role: { $ref: "#/components/schemas/UserRole" },
                        isVerifiedByAdmin: { type: "boolean" },
                        createdAt: { type: "string", format: "date-time" },
                    },
                },
                EmploymentProfile: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        userId: { type: "string", format: "uuid" },
                        employerName: { type: "string", nullable: true },
                        jobTitle: { type: "string", nullable: true },
                        incomeRange: {
                            type: "string",
                            nullable: true,
                            enum: ["below_100k", "100k_300k", "300k_500k", "500k_1m", "above_1m"],
                        },
                        workAddress: { type: "string", nullable: true },
                    },
                },
                // ── Auth ──────────────────────────────────────────────────────────
                TokenPair: {
                    type: "object",
                    properties: {
                        accessToken: { type: "string", description: "JWT, expires in 15 min" },
                        refreshToken: { type: "string", description: "JWT, expires in 7 days" },
                    },
                },
                AuthResponse: {
                    type: "object",
                    properties: {
                        user: { $ref: "#/components/schemas/User" },
                        accessToken: { type: "string" },
                        refreshToken: { type: "string" },
                    },
                },
                // ── Property ──────────────────────────────────────────────────────
                PropertyType: {
                    type: "string",
                    enum: ["apartment", "duplex", "bungalow", "studio", "commercial", "land", "storey_building", "terrace", "semi_detached", "detached", "penthouse"],
                },
                PropertyStatus: {
                    type: "string",
                    enum: ["draft", "pending_review", "published", "rented", "for_sale", "sold", "archived"],
                },
                PropertyPurpose: {
                    type: "string",
                    enum: ["rent", "sale", "both"],
                },
                Property: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        landlordId: { type: "string", format: "uuid" },
                        title: { type: "string" },
                        description: { type: "string", nullable: true },
                        type: { $ref: "#/components/schemas/PropertyType" },
                        status: { $ref: "#/components/schemas/PropertyStatus" },
                        purpose: { $ref: "#/components/schemas/PropertyPurpose" },
                        address: { type: "string" },
                        lga: { type: "string", nullable: true },
                        state: { type: "string" },
                        latitude: { type: "number", nullable: true },
                        longitude: { type: "number", nullable: true },
                        nearestLandmark: { type: "string", nullable: true },
                        totalUnits: { type: "integer" },
                        availableUnits: { type: "integer" },
                        basePrice: { type: "string", description: "Kobo value (returned as string by Postgres bigint)" },
                        agreementFeePercent: { type: "number" },
                        cautionFeePercent: { type: "number" },
                        amenities: { type: "array", nullable: true, items: { type: "string" } },
                        isFeatured: { type: "boolean" },
                        walkScore: { type: "integer", nullable: true },
                        transitScore: { type: "integer", nullable: true },
                        availableFrom: { type: "string", format: "date", nullable: true },
                        totalAreaSqm: { type: "integer", nullable: true },
                        deletedAt: { type: "string", format: "date-time", nullable: true },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" },
                    },
                },
                PropertyPhoto: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        propertyId: { type: "string", format: "uuid" },
                        url: { type: "string", format: "uri" },
                        key: { type: "string" },
                        order: { type: "integer" },
                        caption: { type: "string", nullable: true },
                        createdAt: { type: "string", format: "date-time" },
                    },
                },
                FloorPlan: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        propertyId: { type: "string", format: "uuid" },
                        url: { type: "string", format: "uri" },
                        key: { type: "string" },
                        type: { type: "string", enum: ["2d", "3d"] },
                        createdAt: { type: "string", format: "date-time" },
                    },
                },
                PriceHistory: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        propertyId: { type: "string", format: "uuid" },
                        oldPrice: { type: "string", description: "Previous price in kobo (bigint as string)" },
                        newPrice: { type: "string", description: "New price in kobo (bigint as string)" },
                        createdAt: { type: "string", format: "date-time" },
                    },
                },
                UnitType: {
                    type: "string",
                    enum: ["mini_flat", "studio", "1_bed", "2_bed", "3_bed", "4_bed", "5_bed_plus", "duplex", "penthouse", "commercial"],
                },
                UnitStatus: {
                    type: "string",
                    enum: ["available", "occupied", "maintenance", "reserved"],
                },
                PropertyUnit: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        propertyId: { type: "string", format: "uuid" },
                        unitName: { type: "string" },
                        floor: { type: "integer", nullable: true },
                        type: { $ref: "#/components/schemas/UnitType" },
                        rentAmount: { type: "string", description: "In kobo (bigint as string)" },
                        status: { $ref: "#/components/schemas/UnitStatus" },
                        bedroomCount: { type: "integer" },
                        bathroomCount: { type: "integer" },
                        isFurnished: { type: "boolean" },
                        description: { type: "string", nullable: true },
                        createdAt: { type: "string", format: "date-time" },
                    },
                },
                UploadResult: {
                    type: "object",
                    properties: {
                        url: { type: "string", format: "uri", description: "Public Supabase Storage URL" },
                        key: { type: "string", description: "Storage key — pass this to photo/floor-plan/document attach endpoints" },
                        bucket: { type: "string" },
                        mimeType: { type: "string" },
                        size: { type: "integer", description: "File size in bytes" },
                    },
                },
                // ── Application / Lease ───────────────────────────────────────────
                ApplicationStatus: {
                    type: "string",
                    enum: ["draft", "submitted", "under_review", "approved", "rejected", "withdrawn"],
                },
                Application: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        tenantId: { type: "string", format: "uuid" },
                        propertyId: { type: "string", format: "uuid" },
                        unitId: { type: "string", format: "uuid", nullable: true },
                        agentId: { type: "string", format: "uuid", nullable: true },
                        status: { $ref: "#/components/schemas/ApplicationStatus" },
                        step: { type: "integer", example: 1 },
                        moveInDate: { type: "string", format: "date", nullable: true },
                        leaseDurationMonths: { type: "integer", nullable: true },
                        reason: { type: "string", nullable: true },
                        deletedAt: { type: "string", format: "date-time", nullable: true },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" },
                    },
                },
                ApplicationDocument: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        applicationId: { type: "string", format: "uuid" },
                        type: {
                            type: "string",
                            enum: ["gov_id", "income_proof", "headshot", "employer_info", "consent"],
                        },
                        url: { type: "string", format: "uri" },
                        key: { type: "string" },
                        createdAt: { type: "string", format: "date-time" },
                    },
                },
                LeaseStatus: {
                    type: "string",
                    enum: ["pending_signature", "active", "expired", "terminated", "renewed"],
                },
                Lease: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        applicationId: { type: "string", format: "uuid" },
                        tenantId: { type: "string", format: "uuid" },
                        propertyId: { type: "string", format: "uuid" },
                        unitId: { type: "string", format: "uuid", nullable: true },
                        landlordId: { type: "string", format: "uuid" },
                        status: { $ref: "#/components/schemas/LeaseStatus" },
                        startDate: { type: "string", format: "date" },
                        endDate: { type: "string", format: "date" },
                        monthlyRent: { type: "string", description: "In kobo (bigint as string)" },
                        agreementFee: { type: "string", description: "In kobo (bigint as string)" },
                        cautionFee: { type: "string", description: "In kobo (bigint as string)" },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" },
                    },
                },
                RenewalRequest: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        leaseId: { type: "string", format: "uuid" },
                        tenantId: { type: "string", format: "uuid" },
                        durationMonths: { type: "integer", enum: [6, 12] },
                        status: { type: "string", enum: ["pending", "approved", "rejected"] },
                        createdAt: { type: "string", format: "date-time" },
                    },
                },
                // ── KYC ───────────────────────────────────────────────────────────
                KycStatus: {
                    type: "string",
                    enum: ["draft", "submitted", "under_review", "approved", "rejected", "info_requested"],
                },
                KycDocument: {
                    type: "object",
                    properties: {
                        type: {
                            type: "string",
                            enum: ["government_id", "proof_of_address", "cac_certificate", "property_title", "utility_bill", "passport_photo"],
                        },
                        url: { type: "string", format: "uri" },
                        key: { type: "string" },
                        uploadedAt: { type: "string", format: "date-time" },
                    },
                },
                KycApplication: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        userId: { type: "string", format: "uuid" },
                        role: { $ref: "#/components/schemas/UserRole" },
                        currentStep: { type: "integer", example: 1 },
                        status: { $ref: "#/components/schemas/KycStatus" },
                        nin: { type: "string", nullable: true, example: "12345678901" },
                        companyName: { type: "string", nullable: true },
                        cacNumber: { type: "string", nullable: true },
                        officeAddress: { type: "string", nullable: true },
                        numberOfProperties: { type: "integer", nullable: true },
                        propertyDetails: { type: "array", nullable: true, items: { type: "object" } },
                        documents: {
                            type: "array",
                            nullable: true,
                            items: { $ref: "#/components/schemas/KycDocument" },
                        },
                        rejectionReason: { type: "string", nullable: true },
                        adminNote: { type: "string", nullable: true },
                        submittedAt: { type: "string", format: "date-time", nullable: true },
                        reviewedAt: { type: "string", format: "date-time", nullable: true },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" },
                    },
                },
                // ── Admin ─────────────────────────────────────────────────────────
                DisputeStatus: {
                    type: "string",
                    enum: ["open", "under_review", "resolved", "closed"],
                },
                Dispute: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        raisedById: { type: "string", format: "uuid" },
                        propertyId: { type: "string", format: "uuid" },
                        leaseId: { type: "string", format: "uuid", nullable: true },
                        description: { type: "string" },
                        status: { $ref: "#/components/schemas/DisputeStatus" },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" },
                    },
                },
                AuditLog: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        adminId: { type: "string", format: "uuid" },
                        action: { type: "string", example: "moderate_property" },
                        targetType: { type: "string", example: "Property" },
                        targetId: { type: "string", format: "uuid" },
                        meta: { type: "object", nullable: true },
                        performedAt: { type: "string", format: "date-time" },
                    },
                },
                // ── Agent ─────────────────────────────────────────────────────────
                Commission: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        agentId: { type: "string", format: "uuid" },
                        leaseId: { type: "string", format: "uuid" },
                        amount: { type: "string", description: "In kobo (bigint as string)" },
                        status: { type: "string", enum: ["pending", "paid"] },
                        paidAt: { type: "string", format: "date-time", nullable: true },
                        createdAt: { type: "string", format: "date-time" },
                    },
                },
                AgentAssignment: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        agentId: { type: "string", format: "uuid" },
                        applicationId: { type: "string", format: "uuid" },
                        assignedAt: { type: "string", format: "date-time" },
                    },
                },
                // ── Messaging ─────────────────────────────────────────────────────
                Message: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        conversationId: { type: "string", format: "uuid" },
                        senderId: { type: "string", format: "uuid" },
                        content: { type: "string" },
                        sentAt: { type: "string", format: "date-time" },
                        sender: { $ref: "#/components/schemas/PublicUser" },
                    },
                },
                Conversation: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        lastMessageAt: { type: "string", format: "date-time", nullable: true },
                        participants: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    userId: { type: "string", format: "uuid" },
                                    user: { $ref: "#/components/schemas/PublicUser" },
                                    lastReadAt: { type: "string", format: "date-time", nullable: true },
                                },
                            },
                        },
                        lastMessage: { allOf: [{ $ref: "#/components/schemas/Message" }], nullable: true },
                    },
                },
                // ── Notifications ─────────────────────────────────────────────────
                Notification: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        userId: { type: "string", format: "uuid" },
                        type: { type: "string" },
                        title: { type: "string" },
                        body: { type: "string" },
                        data: { type: "object", nullable: true },
                        isRead: { type: "boolean" },
                        readAt: { type: "string", format: "date-time", nullable: true },
                        createdAt: { type: "string", format: "date-time" },
                    },
                },
                // ── Community ─────────────────────────────────────────────────────
                CommunityNotice: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        authorId: { type: "string", format: "uuid" },
                        propertyId: { type: "string", format: "uuid", nullable: true },
                        title: { type: "string" },
                        content: { type: "string" },
                        publishedAt: { type: "string", format: "date-time", nullable: true },
                        createdAt: { type: "string", format: "date-time" },
                    },
                },
                AnonymousReport: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        description: { type: "string" },
                        category: { type: "string", enum: ["noise", "safety", "maintenance", "fraud", "other"] },
                        propertyId: { type: "string", format: "uuid", nullable: true },
                        createdAt: { type: "string", format: "date-time" },
                    },
                },
                // ── Maintenance ───────────────────────────────────────────────────
                MaintenanceCategory: {
                    type: "string",
                    enum: ["plumbing", "electrical", "structural", "appliance", "pest_control", "hvac", "security", "other"],
                },
                MaintenanceStatus: {
                    type: "string",
                    enum: ["submitted", "acknowledged", "in_progress", "resolved", "closed"],
                },
                MaintenanceRequest: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        tenantId: { type: "string", format: "uuid" },
                        propertyId: { type: "string", format: "uuid" },
                        category: { $ref: "#/components/schemas/MaintenanceCategory" },
                        description: { type: "string" },
                        photoUrls: { type: "array", nullable: true, items: { type: "string", format: "uri" } },
                        status: { $ref: "#/components/schemas/MaintenanceStatus" },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" },
                    },
                },
                // ── Inspections ───────────────────────────────────────────────────
                MoveInInspection: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        leaseId: { type: "string", format: "uuid" },
                        status: { type: "string", enum: ["in_progress", "completed"] },
                        completedAt: { type: "string", format: "date-time", nullable: true },
                        createdAt: { type: "string", format: "date-time" },
                    },
                },
                MoveOutRecord: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        leaseId: { type: "string", format: "uuid" },
                        status: {
                            type: "string",
                            enum: ["initiated", "checklist_pending", "inspection_scheduled", "inspection_done", "refund_processing", "completed"],
                        },
                        landlordNote: { type: "string", nullable: true },
                        scheduledInspectionDate: { type: "string", format: "date-time", nullable: true },
                        refundEstimate: { type: "string", nullable: true, description: "In kobo (bigint as string)" },
                        checklist: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    id: { type: "string", format: "uuid" },
                                    item: { type: "string" },
                                    isCompleted: { type: "boolean" },
                                    completedAt: { type: "string", format: "date-time", nullable: true },
                                },
                            },
                        },
                    },
                },
                InspectionRoom: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        inspectionId: { type: "string", format: "uuid" },
                        inspectionType: { type: "string", enum: ["move_in", "move_out"] },
                        name: { type: "string" },
                        notes: { type: "string", nullable: true },
                        isComplete: { type: "boolean" },
                    },
                },
                // ── Tenant UX ─────────────────────────────────────────────────────
                Review: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        tenantId: { type: "string", format: "uuid" },
                        propertyId: { type: "string", format: "uuid" },
                        rating: { type: "integer", minimum: 1, maximum: 5 },
                        content: { type: "string", nullable: true },
                        isVerified: { type: "boolean" },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" },
                    },
                },
                ServiceRequest: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        tenantId: { type: "string", format: "uuid" },
                        type: { type: "string", enum: ["key_replacement", "plumber", "electrician", "carpenter", "other"] },
                        description: { type: "string" },
                        status: { type: "string", enum: ["pending", "assigned", "in_progress", "completed", "cancelled"] },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" },
                    },
                },
                // ── Payments ──────────────────────────────────────────────────────
                PaymentType: {
                    type: "string",
                    enum: ["rent", "agreement_fee", "caution_fee", "utility", "service", "wallet_deposit", "wallet_withdrawal"],
                },
                PaymentStatus: {
                    type: "string",
                    enum: ["pending", "success", "failed", "refunded"],
                },
                Payment: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        tenantId: { type: "string", format: "uuid" },
                        leaseId: { type: "string", format: "uuid", nullable: true },
                        type: { $ref: "#/components/schemas/PaymentType" },
                        amount: { type: "string", description: "In kobo (bigint as string)" },
                        status: { $ref: "#/components/schemas/PaymentStatus" },
                        paystackReference: { type: "string", nullable: true },
                        idempotencyKey: { type: "string", nullable: true },
                        paidAt: { type: "string", format: "date-time", nullable: true },
                        deletedAt: { type: "string", format: "date-time", nullable: true },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" },
                    },
                },
                // ── Wallet ────────────────────────────────────────────────────────
                Wallet: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        userId: { type: "string", format: "uuid" },
                        balance: { type: "string", description: "In kobo (bigint as string)" },
                        totalDeposited: { type: "string", description: "In kobo (bigint as string)" },
                        totalSpent: { type: "string", description: "In kobo (bigint as string)" },
                        autoSaveForRent: { type: "boolean" },
                        interestInvestment: { type: "boolean" },
                        lowBalanceAlertThreshold: { type: "string", description: "In kobo (bigint as string)" },
                        receiptPreference: { type: "string", enum: ["email", "sms", "both", "none"] },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" },
                    },
                },
                WalletTransaction: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        walletId: { type: "string", format: "uuid" },
                        type: { type: "string", enum: ["deposit", "withdrawal", "rent_payment", "refund", "fee"] },
                        amount: { type: "string", description: "In kobo (bigint as string)" },
                        balanceBefore: { type: "string", description: "In kobo (bigint as string)" },
                        balanceAfter: { type: "string", description: "In kobo (bigint as string)" },
                        reference: { type: "string", nullable: true },
                        status: { type: "string", enum: ["pending", "success", "failed"] },
                        description: { type: "string", nullable: true },
                        createdAt: { type: "string", format: "date-time" },
                    },
                },
                // ── Bank Accounts ─────────────────────────────────────────────────
                BankAccount: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        userId: { type: "string", format: "uuid" },
                        accountNumber: { type: "string" },
                        bankName: { type: "string" },
                        bankCode: { type: "string" },
                        accountName: { type: "string" },
                        isDefault: { type: "boolean" },
                        isVerified: { type: "boolean" },
                        createdAt: { type: "string", format: "date-time" },
                    },
                },
                // ── Payment Methods ───────────────────────────────────────────────
                PaymentMethod: {
                    type: "object",
                    properties: {
                        id: { type: "string", format: "uuid" },
                        userId: { type: "string", format: "uuid" },
                        type: { type: "string", enum: ["card", "bank_transfer", "ussd"] },
                        last4: { type: "string", nullable: true },
                        bankName: { type: "string", nullable: true },
                        isDefault: { type: "boolean" },
                        createdAt: { type: "string", format: "date-time" },
                    },
                },
            },
        },
        tags: [
            { name: "Auth", description: "Registration, login, token management, password flows" },
            { name: "Users", description: "Profile management and admin user operations" },
            { name: "KYC", description: "Identity verification for landlords, agents, and tenants" },
            { name: "Properties", description: "Property listings — CRUD, photos, floor plans, units, price history" },
            { name: "Media", description: "File uploads to Supabase Storage" },
            { name: "Applications", description: "4-step rental applications, documents, lease creation" },
            { name: "Leases", description: "Lease lifecycle, digital signing, renewal requests" },
            { name: "Payments", description: "Paystack-powered rent and fee payments, payment methods, bank accounts" },
            { name: "Wallet", description: "In-app wallet — deposit, withdraw, transaction history, settings" },
            { name: "Maintenance", description: "Tenant maintenance requests and landlord status updates" },
            { name: "Tenant UX", description: "Favourites, waitlist, price alerts, reviews, on-demand services" },
            { name: "Messaging", description: "In-app conversations and messages between users" },
            { name: "Notifications", description: "In-app notifications and push device token registration" },
            { name: "Community", description: "Community notice board and anonymous issue reports" },
            { name: "Landlord", description: "Landlord dashboard, tenant list, payout history" },
            { name: "Agent", description: "Agent dashboard, application assignments, commission tracking" },
            { name: "Admin", description: "Platform analytics, property moderation, disputes, refunds, audit log" },
        ],
    },
    apis: ["./src/routes/*.ts"],
};
export const swaggerSpec = swaggerJsdoc(options);
//# sourceMappingURL=swagger.js.map