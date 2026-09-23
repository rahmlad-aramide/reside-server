import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
import { Application } from "./Application.ts";
export declare class AgentAssignment extends BaseEntity {
    agentId: string;
    applicationId: string;
    assignedAt: Date;
    agent: User;
    application: Application;
}
//# sourceMappingURL=AgentAssignment.d.ts.map