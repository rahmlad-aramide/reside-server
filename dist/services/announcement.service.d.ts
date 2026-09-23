import { Announcement, AnnouncementAudience } from "../entities/Announcement.ts";
export declare const listAnnouncementsService: (page: number, limit: number) => Promise<{
    data: Announcement[];
    total: number;
}>;
export declare const getAnnouncementService: (id: string) => Promise<Announcement>;
export declare const createAnnouncementService: (landlordId: string, params: {
    title: string;
    body: string;
    audience?: AnnouncementAudience;
    propertyId?: string;
    unitId?: string;
    scheduledAt?: Date;
}) => Promise<Announcement>;
export declare const updateAnnouncementService: (landlordId: string, id: string, params: Partial<Pick<Announcement, "title" | "body" | "audience" | "scheduledAt">>) => Promise<Announcement | null>;
export declare const deleteAnnouncementService: (landlordId: string, id: string) => Promise<void>;
export declare const sendAnnouncementService: (landlordId: string, id: string) => Promise<Announcement | null>;
//# sourceMappingURL=announcement.service.d.ts.map