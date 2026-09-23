import { BaseEntity } from "./BaseEntity.ts";
import { CoOwnershipGroup } from "./CoOwnershipGroup.ts";
import { User } from "./User.ts";
export declare enum MemberStatus {
    INVITED = "invited",
    ACTIVE = "active",
    EXITED = "exited"
}
export declare class CoOwnershipMember extends BaseEntity {
    groupId: string;
    userId: string;
    ownershipPercent: number;
    contribution: number;
    status: MemberStatus;
    group: CoOwnershipGroup;
    user: User;
}
//# sourceMappingURL=CoOwnershipMember.d.ts.map