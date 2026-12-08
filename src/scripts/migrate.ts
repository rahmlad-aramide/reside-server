// Applies pending migrations. Run on every deploy: `npm run migrate` (compiled: node dist/scripts/migrate.js).
import { AppDataSource } from "../data-source.ts";

await AppDataSource.initialize();
const ran = await AppDataSource.runMigrations({ transaction: "each" });
console.log(ran.length ? `Applied: ${ran.map((m) => m.name).join(", ")}` : "No pending migrations");
await AppDataSource.destroy();
