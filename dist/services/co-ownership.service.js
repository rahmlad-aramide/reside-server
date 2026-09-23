import { AppDataSource } from "../data-source.js";
import { CoOwnershipGroup, CoOwnershipStatus } from "../entities/CoOwnershipGroup.js";
import { CoOwnershipMember, MemberStatus } from "../entities/CoOwnershipMember.js";
import { Property } from "../entities/Property.js";
const groupRepo = () => AppDataSource.getRepository(CoOwnershipGroup);
const memberRepo = () => AppDataSource.getRepository(CoOwnershipMember);
export const listCoOwnershipGroupsService = async (userId, page, limit) => {
    const [memberships, total] = await memberRepo().findAndCount({
        where: { userId },
        relations: { group: { property: true } },
        order: { createdAt: "DESC" },
        skip: (page - 1) * limit,
        take: limit,
    });
    return { data: memberships.map((m) => m.group), total };
};
export const createCoOwnershipGroupService = async (userId, params) => {
    const property = await AppDataSource.getRepository(Property).findOne({ where: { id: params.propertyId } });
    if (!property)
        throw Object.assign(new Error("Property not found"), { statusCode: 404 });
    const group = await AppDataSource.transaction(async (em) => {
        const g = em.getRepository(CoOwnershipGroup).create({
            propertyId: params.propertyId,
            name: params.name,
            maxMembers: params.maxMembers,
            totalPrice: params.totalPrice,
            status: CoOwnershipStatus.FORMING,
        });
        await em.getRepository(CoOwnershipGroup).save(g);
        const member = em.getRepository(CoOwnershipMember).create({
            groupId: g.id,
            userId,
            ownershipPercent: params.ownershipPercent,
            contribution: params.contribution,
            status: MemberStatus.ACTIVE,
        });
        await em.getRepository(CoOwnershipMember).save(member);
        return g;
    });
    return groupRepo().findOne({ where: { id: group.id }, relations: { property: true } });
};
export const getCoOwnershipGroupService = async (id) => {
    const group = await groupRepo().findOne({ where: { id }, relations: { property: true } });
    if (!group)
        throw Object.assign(new Error("Co-ownership group not found"), { statusCode: 404 });
    return group;
};
export const updateCoOwnershipGroupStatusService = async (userId, id, status) => {
    const membership = await memberRepo().findOne({ where: { groupId: id, userId, status: MemberStatus.ACTIVE } });
    if (!membership)
        throw Object.assign(new Error("Co-ownership group not found or access denied"), { statusCode: 404 });
    await groupRepo().update(id, { status });
    return groupRepo().findOne({ where: { id }, relations: { property: true } });
};
export const listGroupMembersService = async (groupId) => {
    const group = await groupRepo().findOne({ where: { id: groupId } });
    if (!group)
        throw Object.assign(new Error("Co-ownership group not found"), { statusCode: 404 });
    return memberRepo().find({ where: { groupId }, relations: { user: true } });
};
export const addGroupMemberService = async (groupId, params) => {
    const group = await groupRepo().findOne({ where: { id: groupId } });
    if (!group)
        throw Object.assign(new Error("Co-ownership group not found"), { statusCode: 404 });
    const count = await memberRepo().count({ where: { groupId } });
    if (count >= group.maxMembers)
        throw Object.assign(new Error("Group is at maximum member capacity"), { statusCode: 400 });
    const member = memberRepo().create({
        groupId,
        userId: params.userId,
        ownershipPercent: params.ownershipPercent,
        contribution: params.contribution,
        status: MemberStatus.INVITED,
    });
    return memberRepo().save(member);
};
export const removeGroupMemberService = async (groupId, memberId) => {
    const member = await memberRepo().findOne({ where: { id: memberId, groupId } });
    if (!member)
        throw Object.assign(new Error("Member not found"), { statusCode: 404 });
    await memberRepo().update(memberId, { status: MemberStatus.EXITED });
};
//# sourceMappingURL=co-ownership.service.js.map