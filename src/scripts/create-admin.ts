// Creates (or promotes) an admin account. Safe to re-run.
//   ADMIN_EMAIL=you@x.com ADMIN_PASSWORD='long-password' [ADMIN_FIRST_NAME=.. ADMIN_LAST_NAME=..] npm run admin:create
// Compiled: node dist/scripts/create-admin.js. With an existing user it only sets role=admin
// (and the password if ADMIN_RESET_PASSWORD=true).
import { AppDataSource } from "../data-source.ts";
import { ensureAdmin } from "../utils/admin.utils.ts";

const email = process.env["ADMIN_EMAIL"];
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
const result = await ensureAdmin({
  email,
  password,
  ...(process.env["ADMIN_FIRST_NAME"] && { firstName: process.env["ADMIN_FIRST_NAME"] }),
  ...(process.env["ADMIN_LAST_NAME"] && { lastName: process.env["ADMIN_LAST_NAME"] }),
  resetPassword: process.env["ADMIN_RESET_PASSWORD"] === "true",
});
console.log(`${result === "created" ? "Created" : "Promoted existing user"} ${email.trim().toLowerCase()} ${result === "created" ? "as admin" : "to admin"}`);
await AppDataSource.destroy();
