import { ALLOWED_TYPES } from "./types.js";
import { env } from "../config/env.js";

const resolveFileType = (
  file: Express.Multer.File
): { type: string } => {
  const type = ALLOWED_TYPES[file.mimetype];

  if (!type) {
    return { type: "" };
  }

  if (file.size > env.maxUploadBytes) {
    return { type: "" };
  }

  return { type };
};

export { resolveFileType };
