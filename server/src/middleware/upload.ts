import multer from "multer";
import { env } from "../config/env.js";

const storage = multer.memoryStorage();

const upload = multer({ storage, limits: { fileSize: env.maxUploadBytes } });

export { upload };
