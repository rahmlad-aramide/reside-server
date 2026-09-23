import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
export declare class AuditLog extends BaseEntity {
    adminId: string;
    action: string;
    targetType: string;
    targetId: string;
    meta: Record<string, unknown>;
    performedAt: Date;
    admin: User;
}
//# sourceMappingURL=AuditLog.d.ts.map