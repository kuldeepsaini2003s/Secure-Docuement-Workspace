import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";
import { getUsers, updateUserRole } from "./user.controller.js";

const userRoutes = Router();

userRoutes.get("/", authenticate, authorize("admin"), getUsers);
userRoutes.patch("/:id/role", authenticate, authorize("admin"), updateUserRole);

export { userRoutes };
