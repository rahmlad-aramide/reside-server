import { CommunityNotice } from "../entities/CommunityNotice.ts";
import { AnonymousReport, ReportCategory } from "../entities/AnonymousReport.ts";
import { UserRole } from "../entities/User.ts";
export declare const listNoticesService: (page: number, limit: number) => Promise<{
    data: CommunityNotice[];
    total: number;
}>;
export declare const createNoticeService: (authorId: string, params: {
    title: string;
    content: string;
    propertyId?: string | undefined;
    publishedAt?: Date | undefined;
}) => Promise<CommunityNotice>;
export declare const updateNoticeService: (id: string, userId: string, role: UserRole, params: {
    title?: string | undefined;
    content?: string | undefined;
    publishedAt?: Date | undefined;
}) => Promise<CommunityNotice | null>;
export declare const deleteNoticeService: (id: string, userId: string, role: UserRole) => Promise<void>;
export declare const createReportService: (params: {
    description: string;
    category: ReportCategory;
    propertyId?: string | undefined;
}) => Promise<AnonymousReport>;
export declare const listReportsService: (page: number, limit: number) => Promise<{
    data: AnonymousReport[];
    total: number;
}>;
//# sourceMappingURL=community.service.d.ts.map