import { AppDataSource } from "../data-source.ts";
import { User, UserRole } from "../entities/User.ts";
import { hashPassword } from "./password.utils.ts";

type AdminInput = { email: string; password: string; firstName?: string; lastName?: string; resetPassword?: boolean };

/** Creates the admin, or promotes an existing user with that email. Needs an initialised DataSource. */
export const ensureAdmin = async (input: AdminInput): Promise<"created" | "promoted"> => {
  const repo = AppDataSource.getRepository(User);
  const email = input.email.trim().toLowerCase();
  const existing = await repo.findOne({ where: { email } });
  if (existing) {
    const patch: Partial<User> = { role: UserRole.ADMIN, isEmailVerified: true, isVerifiedByAdmin: true };
    if (input.resetPassword) patch.passwordHash = await hashPassword(input.password);
    await repo.update(existing.id, patch as never);
    return "promoted";
  }
  await repo.save(repo.create({
    email,
    firstName: input.firstName || "Admin",
    lastName: input.lastName || "User",
    role: UserRole.ADMIN,
    passwordHash: await hashPassword(input.password),
    isEmailVerified: true,
    isVerifiedByAdmin: true,
  } as never) as never);
  return "created";
};
