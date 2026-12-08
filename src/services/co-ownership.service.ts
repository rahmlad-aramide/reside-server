import { AppDataSource } from "../data-source.ts";
import { CoOwnershipGroup, CoOwnershipStatus } from "../entities/CoOwnershipGroup.ts";
import { CoOwnershipMember, MemberStatus } from "../entities/CoOwnershipMember.ts";
import { User } from "../entities/User.ts";
import { Property } from "../entities/Property.ts";

const groupRepo = () => AppDataSource.getRepository(CoOwnershipGroup);
const memberRepo = () => AppDataSource.getRepository(CoOwnershipMember);

export const listCoOwnershipGroupsService = async (userId: string, page: number, limit: number) => {
  const [memberships, total] = await memberRepo().findAndCount({
    where: { userId },
    relations: { group: { property: true } },
    order: { createdAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit,
  });
  return { data: memberships.map((m) => m.group), total };
};

export const createCoOwnershipGroupService = async (
  userId: string,
  params: { propertyId: string; name: string; maxMembers: number; totalPrice: number; ownershipPercent: number; contribution: number },
) => {
  const property = await AppDataSource.getRepository(Property).findOne({ where: { id: params.propertyId } });
  if (!property) throw Object.assign(new Error("Property not found"), { statusCode: 404 });

  const group = await AppDataSource.transaction(async (em) => {
    const g = em.getRepository(CoOwnershipGroup).create({
      propertyId: params.propertyId,
      name: params.name,
      maxMembers: params.maxMembers,
      totalPrice: params.totalPrice,
      status: CoOwnershipStatus.FORMING,
    } as never) as unknown as CoOwnershipGroup;
    await em.getRepository(CoOwnershipGroup).save(g);

    const member = em.getRepository(CoOwnershipMember).create({
      groupId: g.id,
      userId,
      ownershipPercent: params.ownershipPercent,
      contribution: params.contribution,
      status: MemberStatus.ACTIVE,
    } as never) as unknown as CoOwnershipMember;
    await em.getRepository(CoOwnershipMember).save(member);

    return g;
  });

  return groupRepo().findOne({ where: { id: group.id }, relations: { property: true } });
};

export const getCoOwnershipGroupService = async (id: string) => {
  const group = await groupRepo().findOne({ where: { id }, relations: { property: true } });
  if (!group) throw Object.assign(new Error("Co-ownership group not found"), { statusCode: 404 });
  return group;
};

export const updateCoOwnershipGroupStatusService = async (userId: string, id: string, status: CoOwnershipStatus) => {
  const membership = await memberRepo().findOne({ where: { groupId: id, userId, status: MemberStatus.ACTIVE } });
  if (!membership) throw Object.assign(new Error("Co-ownership group not found or access denied"), { statusCode: 404 });
  await groupRepo().update(id, { status } as never);
  return groupRepo().findOne({ where: { id }, relations: { property: true } });
};

export const listGroupMembersService = async (groupId: string) => {
  const group = await groupRepo().findOne({ where: { id: groupId } });
  if (!group) throw Object.assign(new Error("Co-ownership group not found"), { statusCode: 404 });
  return memberRepo().find({ where: { groupId }, relations: { user: true } });
};

export const addGroupMemberService = async (
  groupId: string,
  params: { userId?: string; email?: string; ownershipPercent: number; contribution: number },
) => {
  let userId = params.userId;
  if (!userId && params.email) {
    const u = await AppDataSource.getRepository(User).findOne({ where: { email: params.email.trim().toLowerCase() } });
    if (!u) throw Object.assign(new Error("No user with that email"), { statusCode: 404 });
    userId = u.id;
  }
  if (!userId) throw Object.assign(new Error("userId or email is required"), { statusCode: 422 });
  if (!(params.ownershipPercent > 0 && params.ownershipPercent <= 100)) throw Object.assign(new Error("ownershipPercent must be between 0 and 100"), { statusCode: 422 });
  if (!(params.contribution >= 0)) throw Object.assign(new Error("contribution must be a non-negative number"), { statusCode: 422 });
  const group = await groupRepo().findOne({ where: { id: groupId } });
  if (!group) throw Object.assign(new Error("Co-ownership group not found"), { statusCode: 404 });

  const dup = await memberRepo().findOne({ where: { groupId, userId } });
  if (dup) throw Object.assign(new Error("User is already in this group"), { statusCode: 409 });
  const count = await memberRepo().count({ where: { groupId } });
  if (count >= group.maxMembers) throw Object.assign(new Error("Group is at maximum member capacity"), { statusCode: 400 });

  const member = memberRepo().create({
    groupId,
    userId,
    ownershipPercent: params.ownershipPercent,
    contribution: params.contribution,
    status: MemberStatus.INVITED,
  } as never) as unknown as CoOwnershipMember;
  return memberRepo().save(member);
};

export const removeGroupMemberService = async (groupId: string, memberId: string) => {
  const member = await memberRepo().findOne({ where: { id: memberId, groupId } });
  if (!member) throw Object.assign(new Error("Member not found"), { statusCode: 404 });
  await memberRepo().update(memberId, { status: MemberStatus.EXITED } as never);
};

export const updateAgreementService = async (userId: string, id: string, agreement: { structure?: string; exit?: string; management?: string }) => {
  const membership = await memberRepo().findOne({ where: { groupId: id, userId, status: MemberStatus.ACTIVE } });
  if (!membership) throw Object.assign(new Error("Co-ownership group not found or access denied"), { statusCode: 404 });
  await groupRepo().update(id, { agreement } as never);
  return groupRepo().findOne({ where: { id }, relations: { property: true } });
};
