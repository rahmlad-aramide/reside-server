import dotenv from "dotenv";

// ENV_FILE lets scripts load an alternate env file (e.g. .env.localdb for the local test DB)
dotenv.config({ path: process.env.ENV_FILE || ".env" });

const env = {
  PORT: Number(process.env.PORT) || 8080,
  HOST: process.env.HOST as string,
  BASE_URL: process.env.BASE_URL,
  ENVIRONMENT: process.env.NODE_ENV as "development" | "production" | "test",
  getDevBaseUrl() {
    const self = env;
    if (self.ENVIRONMENT === "development" || self.ENVIRONMENT === "test") {
      self.BASE_URL = "/";
    }
    return self.BASE_URL;
  },
  AUTH: {
    JWT_SECRET: process.env.JWT_SECRET as string,
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET as string,
    JWT_ACCESS_EXPIRES_IN: process.env.JWT_ACCESS_EXPIRES_IN || "15m",
    JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
  },
  ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS || "http://localhost:3000",
  GEMINI_API_KEY: process.env.GEMINI_API_KEY as string,
  DATABASE_URL: process.env.DATABASE_URL,
  DB_USERNAME: process.env.DB_USERNAME,
  DB_PASSWORD: process.env.DB_PASSWORD,
  DB_HOST: process.env.DB_HOST,
  DB_PORT: Number(process.env.DB_PORT) || 5432,
  DB_NAME: process.env.DB_NAME,
  DB_SSL: process.env.DB_SSL === "true",
  SESSION_SECRET: process.env.SESSION_SECRET as string,
  REDIS_USERNAME: process.env.REDIS_USERNAME,
  REDIS_PASSWORD: process.env.REDIS_PASSWORD,
  REDIS_HOST: process.env.REDIS_HOST,
  REDIS_PORT: Number(process.env.REDIS_PORT),
  PAYSTACK_SECRET_KEY: process.env.PAYSTACK_SECRET_KEY as string,
  PAYSTACK_PUBLIC_KEY: process.env.PAYSTACK_PUBLIC_KEY as string,
  SUPABASE_URL: process.env.SUPABASE_URL as string,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY as string,
  SUPABASE_STORAGE_BUCKET: process.env.SUPABASE_STORAGE_BUCKET || "reside-base",
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID as string,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET as string,
  FACEBOOK_APP_ID: process.env.FACEBOOK_APP_ID as string,
  FACEBOOK_APP_SECRET: process.env.FACEBOOK_APP_SECRET as string,
  EMAIL_HOST: process.env.EMAIL_HOST as string,
  EMAIL_PORT: Number(process.env.EMAIL_PORT) || 465,
  EMAIL_USER: process.env.EMAIL_USER as string,
  EMAIL_PASS: process.env.EMAIL_PASS as string,
  SMS_PROVIDER_API_KEY: process.env.SMS_PROVIDER_API_KEY as string,
};

export default env;
