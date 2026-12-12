import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { upload } from "../../middleware/upload.js";
import {
  getDocuments,
  uploadDocument,
  getOneDocument,
  download,
  deleteDocument,
  getVersions,
  addVersion,
} from "./document.controller.js";

const documentRoutes = Router();

documentRoutes.use(authenticate);

documentRoutes.get("/", getDocuments);
documentRoutes.post("/", upload.single("file"), uploadDocument);
documentRoutes.get("/:id", getOneDocument);
documentRoutes.delete("/:id", deleteDocument);
documentRoutes.get("/:id/download", download);
documentRoutes.get("/:id/versions", getVersions);
documentRoutes.post("/:id/versions", upload.single("file"), addVersion);

export { documentRoutes };
