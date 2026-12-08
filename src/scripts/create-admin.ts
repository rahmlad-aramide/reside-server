// Creates (or promotes) the first admin account. Safe to re-run.
//   ADMIN_EMAIL=you@x.com ADMIN_PASSWORD='long-password' [ADMIN_FIRST_NAME=.. ADMIN_LAST_NAME=..] npm run admin:create
// Compiled: node dist/scripts/create-admin.js. With an existing user it only sets role=admin (and the password if ADMIN_RESET_PASSWORD=true).
import { AppDataSource } from "../data-source.ts";
import { User, UserRole } from "../entities/User.ts";
import { hashPassword } from "../utils/password.utils.ts";

const email = process.env["ADMIN_EMAIL"]?.trim().toLowerCase();
const password = process.env["ADMIN_PASSWORD"];
if (!email || !password) {
  console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD");
  process.exit(1);
}
if (password.length < 12) {
  console.error("ADMIN_PASSWORD must be at least 12 characters");
  process.exit(1);
}

await AppDataSource.initialize();
const repo = AppDataSource.getRepository(User);
const existing = await repo.findOne({ where: { email } });
if (existing) {
  const patch: Partial<User> = { role: UserRole.ADMIN, isEmailVerified: true, isVerifiedByAdmin: true };
  if (process.env["ADMIN_RESET_PASSWORD"] === "true") patch.passwordHash = await hashPassword(password);
  await repo.update(existing.id, patch as never);
  console.log(`Promoted existing user ${email} to admin`);
} else {
  await repo.save(repo.create({
    email,
    firstName: process.env["ADMIN_FIRST_NAME"] || "Admin",
    lastName: process.env["ADMIN_LAST_NAME"] || "User",
    role: UserRole.ADMIN,
    passwordHash: await hashPassword(password),
    isEmailVerified: true,
    isVerifiedByAdmin: true,
  } as never) as never);
  console.log(`Created admin ${email}`);
}
await AppDataSource.destroy();
