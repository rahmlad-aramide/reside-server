import { AgentAssignment } from "../entities/AgentAssignment.ts";
import { Commission } from "../entities/Commission.ts";
export declare const getAgentDashboardService: (agentId: string) => Promise<{
    totalAssigned: number;
    openApplications: number;
    commissions: {
        pending: number;
        paid: number;
        pendingAmount: string;
        paidAmount: string;
    };
}>;
export declare const listAgentAssignmentsService: (agentId: string, page: number, limit: number) => Promise<{
    data: AgentAssignment[];
    total: number;
}>;
export declare const assignSelfToApplicationService: (agentId: string, applicationId: string) => Promise<AgentAssignment>;
export declare const listAgentCommissionsService: (agentId: string, page: number, limit: number) => Promise<{
    data: Commission[];
    total: number;
}>;
export declare const getAgentCommissionSummaryService: (agentId: string) => Promise<{
    pending: {
        count: number;
        total: string;
    };
    paid: {
        count: number;
        total: string;
    };
}>;
//# sourceMappingURL=agent.service.d.ts.map