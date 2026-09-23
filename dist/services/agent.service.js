import { AppDataSource } from "../data-source.js";
import { AgentAssignment } from "../entities/AgentAssignment.js";
import { Commission, CommissionStatus } from "../entities/Commission.js";
import { Application, ApplicationStatus } from "../entities/Application.js";
const assignRepo = () => AppDataSource.getRepository(AgentAssignment);
const commRepo = () => AppDataSource.getRepository(Commission);
const appRepo = () => AppDataSource.getRepository(Application);
export const getAgentDashboardService = async (agentId) => {
    const [totalAssigned, openApplications, pendingCommissions, paidCommissions] = await Promise.all([
        assignRepo().count({ where: { agentId } }),
        appRepo().count({
            where: [
                { agentId, status: ApplicationStatus.SUBMITTED },
                { agentId, status: ApplicationStatus.UNDER_REVIEW },
            ],
        }),
        commRepo().count({ where: { agentId, status: CommissionStatus.PENDING } }),
        commRepo().count({ where: { agentId, status: CommissionStatus.PAID } }),
    ]);
    const [pendingTotal, paidTotal] = await Promise.all([
        commRepo()
            .createQueryBuilder("c")
            .where("c.agentId = :agentId", { agentId })
            .andWhere("c.status = :status", { status: CommissionStatus.PENDING })
            .select("COALESCE(SUM(c.amount), 0)", "total")
            .getRawOne(),
        commRepo()
            .createQueryBuilder("c")
            .where("c.agentId = :agentId", { agentId })
            .andWhere("c.status = :status", { status: CommissionStatus.PAID })
            .select("COALESCE(SUM(c.amount), 0)", "total")
            .getRawOne(),
    ]);
    return {
        totalAssigned,
        openApplications,
        commissions: {
            pending: pendingCommissions,
            paid: paidCommissions,
            pendingAmount: pendingTotal.total,
            paidAmount: paidTotal.total,
        },
    };
};
export const listAgentAssignmentsService = async (agentId, page, limit) => {
    const [data, total] = await assignRepo().findAndCount({
        where: { agentId },
        relations: { application: true },
        order: { assignedAt: "DESC" },
        skip: (page - 1) * limit,
        take: limit,
    });
    return { data, total };
};
export const assignSelfToApplicationService = async (agentId, applicationId) => {
    const application = await appRepo().findOne({ where: { id: applicationId } });
    if (!application)
        throw Object.assign(new Error("Application not found"), { statusCode: 404 });
    if (application.status !== ApplicationStatus.SUBMITTED &&
        application.status !== ApplicationStatus.UNDER_REVIEW) {
        throw Object.assign(new Error("Cannot assign to a closed application"), { statusCode: 400 });
    }
    const existing = await assignRepo().findOne({ where: { agentId, applicationId } });
    if (existing)
        throw Object.assign(new Error("Already assigned to this application"), { statusCode: 409 });
    const assignment = assignRepo().create({
        agentId,
        applicationId,
        assignedAt: new Date(),
    });
    await assignRepo().save(assignment);
    // Also set agentId on the application itself
    await appRepo().update(applicationId, { agentId });
    return assignment;
};
export const listAgentCommissionsService = async (agentId, page, limit) => {
    const [data, total] = await commRepo().findAndCount({
        where: { agentId },
        relations: { lease: true },
        order: { createdAt: "DESC" },
        skip: (page - 1) * limit,
        take: limit,
    });
    return { data, total };
};
export const getAgentCommissionSummaryService = async (agentId) => {
    const result = await commRepo()
        .createQueryBuilder("c")
        .where("c.agentId = :agentId", { agentId })
        .select("c.status", "status")
        .addSelect("COUNT(*)", "count")
        .addSelect("COALESCE(SUM(c.amount), 0)", "total")
        .groupBy("c.status")
        .getRawMany();
    const summary = { pending: { count: 0, total: "0" }, paid: { count: 0, total: "0" } };
    for (const row of result) {
        if (row.status === CommissionStatus.PENDING) {
            summary.pending = { count: Number(row.count), total: row.total };
        }
        else if (row.status === CommissionStatus.PAID) {
            summary.paid = { count: Number(row.count), total: row.total };
        }
    }
    return summary;
};
//# sourceMappingURL=agent.service.js.map