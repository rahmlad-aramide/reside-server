import { AppDataSource } from "../data-source.ts";
import { CommunityNotice } from "../entities/CommunityNotice.ts";
import { AnonymousReport, ReportCategory } from "../entities/AnonymousReport.ts";
import { UserRole } from "../entities/User.ts";

const noticeRepo = () => AppDataSource.getRepository(CommunityNotice);
const reportRepo = () => AppDataSource.getRepository(AnonymousReport);

export const listNoticesService = async (page: number, limit: number) => {
  const [data, total] = await noticeRepo().findAndCount({
    relations: { author: true },
    order: { publishedAt: "DESC", createdAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
  });
  return { data, total };
};

export const createNoticeService = async (
  authorId: string,
  params: {
    title: string;
    content: string;
    category?: string | undefined;
    propertyId?: string | undefined;
    publishedAt?: Date | undefined;
  },
) => {
  const notice = noticeRepo().create({
    authorId,
    title: params.title,
    content: params.content,
    ...(params.category !== undefined && { category: params.category }),
    ...(params.propertyId !== undefined && { propertyId: params.propertyId }),
    publishedAt: params.publishedAt ?? new Date(),
  } as never) as unknown as CommunityNotice;
  return noticeRepo().save(notice);
};

export const updateNoticeService = async (
  id: string,
  userId: string,
  role: UserRole,
  params: {
    title?: string | undefined;
    content?: string | undefined;
    publishedAt?: Date | undefined;
  },
) => {
  const notice = await noticeRepo().findOne({ where: { id } });
  if (!notice) throw Object.assign(new Error("Notice not found"), { statusCode: 404 });
  if (role !== UserRole.ADMIN && notice.authorId !== userId)
    throw Object.assign(new Error("Access denied"), { statusCode: 403 });

  const update: Record<string, unknown> = {};
  if (params.title !== undefined) update["title"] = params.title;
  if (params.content !== undefined) update["content"] = params.content;
  if (params.publishedAt !== undefined) update["publishedAt"] = params.publishedAt;

  await noticeRepo().update(id, update as never);
  return noticeRepo().findOne({ where: { id }, relations: { author: true } });
};

export const deleteNoticeService = async (id: string, userId: string, role: UserRole) => {
  const notice = await noticeRepo().findOne({ where: { id } });
  if (!notice) throw Object.assign(new Error("Notice not found"), { statusCode: 404 });
  if (role !== UserRole.ADMIN && notice.authorId !== userId)
    throw Object.assign(new Error("Access denied"), { statusCode: 403 });
  await noticeRepo().remove(notice);
};

export const createReportService = async (params: {
  description: string;
  category: ReportCategory;
  propertyId?: string | undefined;
}) => {
  const report = reportRepo().create({
    description: params.description,
    category: params.category,
    ...(params.propertyId !== undefined && { propertyId: params.propertyId }),
  } as never) as unknown as AnonymousReport;
  return reportRepo().save(report);
};

export const listReportsService = async (page: number, limit: number) => {
  const [data, total] = await reportRepo().findAndCount({
    order: { createdAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
  });
  return { data, total };
};
