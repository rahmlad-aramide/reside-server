import pkg from "pg";
const { Pool } = pkg;
import env from "./environment/index.js";
const pool = new Pool({
    user: env.DB_USERNAME,
    password: env.DB_PASSWORD,
    host: env.DB_HOST,
    port: env.DB_PORT,
    database: env.DB_NAME
});
pool.on("connect", () => {
    console.log("Connection pool established with Database");
});
export default pool;
//# sourceMappingURL=db.js.map