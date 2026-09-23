import "reflect-metadata";
import cors from "cors";
import express, {} from "express";
import swaggerUi from "swagger-ui-express";
import env from "./config/environment/index.js";
import { swaggerSpec } from "./config/swagger.js";
import errorHandling from "./middlewares/error-handler.js";
import webhookRoutes from "./routes/webhooks.route.js";
import mainRoutes from "./routes/index.js";
const app = express();
// Paystack webhook must receive raw body — mount BEFORE express.json()
app.use("/v1/webhooks", express.raw({ type: "application/json" }), webhookRoutes);
const allowedOrigins = env.ALLOWED_ORIGINS.split(",").map((o) => o.trim());
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/v1", mainRoutes);
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customSiteTitle: "Reside API Docs",
    swaggerOptions: { persistAuthorization: true },
}));
app.get("/docs.json", (_req, res) => {
    res.json(swaggerSpec);
});
app.get("/", (_req, res) => {
    res.send(`<h3>Reside API is running</h3><p>Visit <a href="/docs">/docs</a> for API documentation.</p>`);
});
app.use(errorHandling);
export default app;
//# sourceMappingURL=app.js.map