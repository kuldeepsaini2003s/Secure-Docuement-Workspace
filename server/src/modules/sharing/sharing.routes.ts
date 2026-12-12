import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { getShares, addShare, removeShare } from "./sharing.controller.js";

const sharingRoutes = Router();

sharingRoutes.use(authenticate);

sharingRoutes.get("/:id/shares", getShares);
sharingRoutes.post("/:id/shares", addShare);
sharingRoutes.delete("/:id/shares/:shareId", removeShare);

export { sharingRoutes };
