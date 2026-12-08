import { AppDataSource } from "../data-source.ts";
import { User, UserRole } from "../entities/User.ts";
import { EmploymentProfile } from "../entities/EmploymentProfile.ts";

const userRepo = () => AppDataSource.getRepository(User);
const employmentRepo = () => AppDataSource.getRepository(EmploymentProfile);

export const getProfileService = async (id: string) => {
  const user = await userRepo().findOne({ where: { id } });
  if (!user) throw Object.assign(new Error("User not found"), { statusCode: 404 });
  return user;
};

export const updateProfileService = async (
  id: string,
  data: Partial<Pick<User, "firstName" | "lastName" | "phone" | "bio" | "avatarUrl" | "emergencyContact">>,
) => {
  await userRepo().update(id, data);
  return userRepo().findOne({ where: { id } });
};

export const deleteAccountService = async (id: string) => {
  await userRepo().softDelete(id);
};

export const getEmploymentService = async (userId: string) => {
  return employmentRepo().findOne({ where: { userId } });
};

export const upsertEmploymentService = async (
  userId: string,
  data: Partial<EmploymentProfile>,
) => {
  const existing = await employmentRepo().findOne({ where: { userId } });
  if (existing) {
    await employmentRepo().update(existing.id, data);
    return employmentRepo().findOne({ where: { userId } });
  }
  const profile = employmentRepo().create({ userId, ...data });
  return employmentRepo().save(profile);
};

export const getPublicProfileService = async (id: string) => {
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

export const listUsersService = async (
  page: number,
  limit: number,
  role?: UserRole,
) => {
  const qb = userRepo().createQueryBuilder("user").withDeleted();
  if (role) qb.where("user.role = :role", { role });
  const [data, total] = await qb
    .skip((page - 1) * limit)
    .take(limit)
    .getManyAndCount();
  return { data, total };
};

export const banUserService = async (id: string, ban: boolean) => {
  await userRepo().update(id, { isBanned: ban });
};

export const verifyUserService = async (id: string) => {
  await userRepo().update(id, { isVerifiedByAdmin: true });
};

export const adminUpdateUserService = async (
  id: string,
  data: Partial<User>,
) => {
  await userRepo().update(id, data);
  return userRepo().findOneBy({ id });
};

export const adminDeleteUserService = async (id: string) => {
  await userRepo().delete(id);
};
