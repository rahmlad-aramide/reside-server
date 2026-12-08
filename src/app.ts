import "reflect-metadata";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import swaggerUi from "swagger-ui-express";
import { AppDataSource } from "./data-source.ts";
import env from "./config/environment/index.ts";
import { swaggerSpec } from "./config/swagger.ts";
import errorHandling from "./middlewares/error-handler.ts";
import webhookRoutes from "./routes/webhooks.route.ts";
import mainRoutes from "./routes/index.ts";

const app: Application = express();

// Behind Traefik (Dokploy) the client IP comes from X-Forwarded-For; needed for rate limiting.
app.set("trust proxy", 1);
// Swagger UI needs inline scripts; uploads are loaded cross-origin by the frontend.
app.use(helmet({ contentSecurityPolicy: false, crossOriginResourcePolicy: { policy: "cross-origin" } }));
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 100, standardHeaders: "draft-7", legacyHeaders: false, message: { status: 429, message: "Too many attempts, try again later", data: null } });

// Paystack webhook must receive raw body — mount BEFORE express.json()
app.use("/v1/webhooks", express.raw({ type: "application/json" }), webhookRoutes);

const allowedOrigins = env.ALLOWED_ORIGINS.split(",").map((o) => o.trim());
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Liveness/readiness probe for Docker and Dokploy: 200 only when the database answers.
app.get("/health", async (_req: Request, res: Response) => {
  try {
    await AppDataSource.query("SELECT 1");
    res.status(200).json({ status: "ok" });
  } catch {
    res.status(503).json({ status: "unavailable" });
  }
});

app.use("/uploads", express.static("uploads")); // local-dev file storage (no Supabase)
app.use("/v1/auth", authLimiter);
app.use("/v1", mainRoutes);

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customSiteTitle: "Reside API Docs",
  swaggerOptions: { persistAuthorization: true },
}));

app.get("/docs.json", (_req: Request, res: Response) => {
  res.json(swaggerSpec);
});

app.get("/", (_req: Request, res: Response) => {
  res.send(
    `<h3>Reside API is running</h3><p>Visit <a href="/docs">/docs</a> for API documentation.</p>`
  );
});

app.use(errorHandling);

export default app;
