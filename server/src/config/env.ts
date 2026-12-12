import dotenv from "dotenv";

dotenv.config();

const env = {
  port: Number(process.env.PORT) || 4000,
  mongodbUri: process.env.MONGODB_URI as string,
  jwtSecret: process.env.AUTH_JWT_SECRET as string,
  sessionTtlHours: Number(process.env.SESSION_TTL_HOURS) || 12,
  storageDir: process.env.STORAGE_DIR || "./storage",
  maxUploadBytes: Number(process.env.MAX_UPLOAD_BYTES) || 5242880,
  trashRetentionDays: Number(process.env.TRASH_RETENTION_DAYS) || 7,
  frontendOrigin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
};

export { env };
