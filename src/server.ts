import http from "http";
import app from "./app.ts";
import { AppDataSource } from "./data-source.ts";

const PORT = process.env.PORT || 8080;

// Bind the port first so platforms that probe for an open port (Render) see the service while the
// database connects. /health returns 503 until the DB answers.
const server = http.createServer(app);
server.listen(PORT, () => {
  console.log(`Server started running on: http://localhost:${PORT}`);
});

AppDataSource.initialize()
  .then(() => {
    console.log("TypeORM DataSource initialized");
  })
  .catch((error: unknown) => {
    console.error("Failed to initialize TypeORM DataSource:", error);
    process.exit(1);
  });
