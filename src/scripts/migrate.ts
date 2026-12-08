// Applies pending migrations. Run on every deploy: `npm run migrate` (compiled: node dist/scripts/migrate.js).
// A database that already has tables but no migration history (created earlier by synchronize or the old
// seed) is baselined: the migrations are recorded as applied WITHOUT running them. Use `npm run schema:diff`
// afterwards to see whether that database is missing columns the entities now have.
import { AppDataSource } from "../data-source.ts";
import { User, UserRole } from "../entities/User.ts";
import { ensureAdmin } from "../utils/admin.utils.ts";

await AppDataSource.initialize();
const qr = AppDataSource.createQueryRunner();
const legacy = (await qr.hasTable("users")) && !(await qr.hasTable("migrations"));
await qr.release();

if (legacy) {
  await AppDataSource.runMigrations({ fake: true });
  console.log(`Existing database without migration history: baselined the initial migration (recorded, not executed).`);
  console.log("Run `npm run schema:diff` to check for missing columns.");
} else {
  const ran = await AppDataSource.runMigrations({ transaction: "each" });
  console.log(ran.length ? `Applied: ${ran.map((m) => m.name).join(", ")}` : "No pending migrations");
}

// Optional bootstrap for hosts without a shell (Render free): if ADMIN_EMAIL and ADMIN_PASSWORD are set and
// no admin exists yet, create one. Remove the variables afterwards.
const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (ADMIN_EMAIL && ADMIN_PASSWORD) {
  if (ADMIN_PASSWORD.length < 12) console.warn("ADMIN_PASSWORD is shorter than 12 characters, skipping admin bootstrap");
  else if (await AppDataSource.getRepository(User).exists({ where: { role: UserRole.ADMIN } })) console.log("An admin already exists, skipping admin bootstrap");
  else console.log(`Admin ${await ensureAdmin({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD })}: ${ADMIN_EMAIL}`);
}
await AppDataSource.destroy();
