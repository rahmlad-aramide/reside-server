import { AppDataSource } from "../data-source.js";
import { User, UserRole } from "../entities/User.js";
import { EmploymentProfile } from "../entities/EmploymentProfile.js";
const userRepo = () => AppDataSource.getRepository(User);
const employmentRepo = () => AppDataSource.getRepository(EmploymentProfile);
export const getProfileService = async (id) => {
    const user = await userRepo().findOne({ where: { id } });
    if (!user)
        throw Object.assign(new Error("User not found"), { statusCode: 404 });
    return user;
};
export const updateProfileService = async (id, data) => {
    await userRepo().update(id, data);
    return userRepo().findOne({ where: { id } });
};
export const deleteAccountService = async (id) => {
    await userRepo().softDelete(id);
};
export const getEmploymentService = async (userId) => {
    return employmentRepo().findOne({ where: { userId } });
};
export const upsertEmploymentService = async (userId, data) => {
    const existing = await employmentRepo().findOne({ where: { userId } });
    if (existing) {
        await employmentRepo().update(existing.id, data);
        return employmentRepo().findOne({ where: { userId } });
    }
    const profile = employmentRepo().create({ userId, ...data });
    return employmentRepo().save(profile);
};
export const getPublicProfileService = async (id) => {
    return userRepo().findOne({
        where: { id },
        select: {
            id: true,
            firstName: true,
            lastName: true,
            avatarUrl: true,
            bio: true,
            role: true,
            isVerifiedByAdmin: true,
            createdAt: true,
        },
    });
};
export const listUsersService = async (page, limit, role) => {
    const qb = userRepo().createQueryBuilder("user").withDeleted();
    if (role)
        qb.where("user.role = :role", { role });
    const [data, total] = await qb
        .skip((page - 1) * limit)
        .take(limit)
        .getManyAndCount();
    return { data, total };
};
export const banUserService = async (id, ban) => {
    await userRepo().update(id, { isBanned: ban });
};
export const verifyUserService = async (id) => {
    await userRepo().update(id, { isVerifiedByAdmin: true });
};
export const adminUpdateUserService = async (id, data) => {
    await userRepo().update(id, data);
    return userRepo().findOneBy({ id });
};
export const adminDeleteUserService = async (id) => {
    await userRepo().delete(id);
};
//# sourceMappingURL=user.service.js.map