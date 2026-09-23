import { AppDataSource } from "../data-source.js";
import { CommunityNotice } from "../entities/CommunityNotice.js";
import { AnonymousReport, ReportCategory } from "../entities/AnonymousReport.js";
import { UserRole } from "../entities/User.js";
const noticeRepo = () => AppDataSource.getRepository(CommunityNotice);
const reportRepo = () => AppDataSource.getRepository(AnonymousReport);
export const listNoticesService = async (page, limit) => {
    const [data, total] = await noticeRepo().findAndCount({
        relations: { author: true },
        order: { publishedAt: "DESC", createdAt: "DESC" },
        skip: (page - 1) * limit,
        take: limit,
    });
    return { data, total };
};
export const createNoticeService = async (authorId, params) => {
    const notice = noticeRepo().create({
        authorId,
        title: params.title,
        content: params.content,
        ...(params.propertyId !== undefined && { propertyId: params.propertyId }),
        publishedAt: params.publishedAt ?? new Date(),
    });
    return noticeRepo().save(notice);
};
export const updateNoticeService = async (id, userId, role, params) => {
    const notice = await noticeRepo().findOne({ where: { id } });
    if (!notice)
        throw Object.assign(new Error("Notice not found"), { statusCode: 404 });
    if (role !== UserRole.ADMIN && notice.authorId !== userId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    const update = {};
    if (params.title !== undefined)
        update["title"] = params.title;
    if (params.content !== undefined)
        update["content"] = params.content;
    if (params.publishedAt !== undefined)
        update["publishedAt"] = params.publishedAt;
    await noticeRepo().update(id, update);
    return noticeRepo().findOne({ where: { id }, relations: { author: true } });
};
export const deleteNoticeService = async (id, userId, role) => {
    const notice = await noticeRepo().findOne({ where: { id } });
    if (!notice)
        throw Object.assign(new Error("Notice not found"), { statusCode: 404 });
    if (role !== UserRole.ADMIN && notice.authorId !== userId)
        throw Object.assign(new Error("Access denied"), { statusCode: 403 });
    await noticeRepo().remove(notice);
};
export const createReportService = async (params) => {
    const report = reportRepo().create({
        description: params.description,
        category: params.category,
        ...(params.propertyId !== undefined && { propertyId: params.propertyId }),
    });
    return reportRepo().save(report);
};
export const listReportsService = async (page, limit) => {
    const [data, total] = await reportRepo().findAndCount({
        order: { createdAt: "DESC" },
        skip: (page - 1) * limit,
        take: limit,
    });
    return { data, total };
};
//# sourceMappingURL=community.service.js.map