import { BaseEntity } from "./BaseEntity.ts";
import { User } from "./User.ts";
export declare class Notification extends BaseEntity {
    userId: string;
    type: string;
    title: string;
    body: string;
    data: Record<string, unknown>;
    isRead: boolean;
    readAt: Date;
    user: User;
}
//# sourceMappingURL=Notification.d.ts.map