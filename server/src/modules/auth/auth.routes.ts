import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { loginUser, logoutUser, currentUser } from "./auth.controller.js";

const authRoutes = Router();

authRoutes.post("/login", loginUser);
authRoutes.post("/logout", authenticate, logoutUser);
authRoutes.get("/me", authenticate, currentUser);

export { authRoutes };
