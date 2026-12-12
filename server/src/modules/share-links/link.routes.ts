import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import {
  createShareLink,
  getShareLinks,
  resolveShareLink,
  downloadShareLink,
  revokeShareLink,
} from "./link.controller.js";

const linkRoutes = Router();

linkRoutes.post("/:id/share-links", authenticate, createShareLink);
linkRoutes.get("/:id/share-links", authenticate, getShareLinks);

const publicLinkRoutes = Router();

publicLinkRoutes.get("/:token/download", downloadShareLink);
publicLinkRoutes.get("/:token", resolveShareLink);
publicLinkRoutes.delete("/:token", authenticate, revokeShareLink);

export { linkRoutes, publicLinkRoutes };
