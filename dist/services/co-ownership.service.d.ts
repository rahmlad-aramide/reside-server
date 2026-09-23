import { CoOwnershipGroup, CoOwnershipStatus } from "../entities/CoOwnershipGroup.ts";
import { CoOwnershipMember } from "../entities/CoOwnershipMember.ts";
export declare const listCoOwnershipGroupsService: (userId: string, page: number, limit: number) => Promise<{
    data: CoOwnershipGroup[];
    total: number;
}>;
export declare const createCoOwnershipGroupService: (userId: string, params: {
    propertyId: string;
    name: string;
    maxMembers: number;
    totalPrice: number;
    ownershipPercent: number;
    contribution: number;
}) => Promise<CoOwnershipGroup | null>;
export declare const getCoOwnershipGroupService: (id: string) => Promise<CoOwnershipGroup>;
export declare const updateCoOwnershipGroupStatusService: (userId: string, id: string, status: CoOwnershipStatus) => Promise<CoOwnershipGroup | null>;
export declare const listGroupMembersService: (groupId: string) => Promise<CoOwnershipMember[]>;
export declare const addGroupMemberService: (groupId: string, params: {
    userId: string;
    ownershipPercent: number;
    contribution: number;
}) => Promise<CoOwnershipMember>;
export declare const removeGroupMemberService: (groupId: string, memberId: string) => Promise<void>;
//# sourceMappingURL=co-ownership.service.d.ts.map