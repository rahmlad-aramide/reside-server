import http from "http";
import app from "./app.ts";
import { AppDataSource } from "./data-source.ts";

const PORT = process.env.PORT || 8080;

AppDataSource.initialize()
  .then(() => {
    console.log("TypeORM DataSource initialized");

    const server = http.createServer(app);
    server.listen(PORT, () => {
      console.log(`Server started running on: http://localhost:${PORT}`);
    });
  })
  .catch((error: unknown) => {
    console.error("Failed to initialize TypeORM DataSource:", error);
    process.exit(1);
  });
