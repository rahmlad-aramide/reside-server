// Prints the SQL needed to make the database match the entities. Changes nothing unless APPLY=yes.
//   npm run schema:diff            -> review
//   APPLY=yes npm run schema:diff  -> run it (take a backup first; review the SQL for DROP statements)
import { AppDataSource } from "../data-source.ts";

await AppDataSource.initialize();
const { upQueries } = await AppDataSource.driver.createSchemaBuilder().log();
if (upQueries.length === 0) {
  console.log("Database schema matches the entities.");
} else {
  console.log(`${upQueries.length} statement(s) needed:\n`);
  for (const q of upQueries) console.log(`${q.query};`);
  if (process.env["APPLY"] === "yes") {
    for (const q of upQueries) await AppDataSource.query(q.query, q.parameters);
    console.log("\nApplied.");
  } else {
    console.log("\nNot applied. Re-run with APPLY=yes to execute.");
  }
}
await AppDataSource.destroy();
