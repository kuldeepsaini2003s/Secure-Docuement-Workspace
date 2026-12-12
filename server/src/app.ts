import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { env } from "./config/env.js";
import { authRoutes } from "./modules/auth/auth.routes.js";
import { userRoutes } from "./modules/users/user.routes.js";
import { documentRoutes } from "./modules/documents/document.routes.js";
import { sharingRoutes } from "./modules/sharing/sharing.routes.js";
import { trashRoutes } from "./modules/trash/trash.routes.js";
import { linkRoutes, publicLinkRoutes } from "./modules/share-links/link.routes.js";
import { errorHandler } from "./middleware/error-handler.js";

const app = express();

app.use(
  cors({
    credentials: true,
    origin: [env.frontendOrigin],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ limit: "5mb", extended: true }));
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/documents", sharingRoutes);
app.use("/api/documents", linkRoutes);
app.use("/api/share-links", publicLinkRoutes);
app.use("/api/trash", trashRoutes);

app.get("/", (req, res) => {
  res.send("Server running on port " + env.port);
});

app.use(errorHandler);

export { app };
