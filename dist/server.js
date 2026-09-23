import http from "http";
import app from "./app.js";
import { AppDataSource } from "./data-source.js";
const PORT = process.env.PORT || 8080;
AppDataSource.initialize()
    .then(() => {
    console.log("TypeORM DataSource initialized");
    const server = http.createServer(app);
    server.listen(PORT, () => {
        console.log(`Server started running on: http://localhost:${PORT}`);
    });
})
    .catch((error) => {
    console.error("Failed to initialize TypeORM DataSource:", error);
    process.exit(1);
});
//# sourceMappingURL=server.js.map