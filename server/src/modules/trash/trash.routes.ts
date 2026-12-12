import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { getTrash, restore, purge } from "./trash.controller.js";

const trashRoutes = Router();

trashRoutes.use(authenticate);

trashRoutes.get("/", getTrash);
trashRoutes.post("/:id/restore", restore);
trashRoutes.delete("/:id", purge);

export { trashRoutes };
