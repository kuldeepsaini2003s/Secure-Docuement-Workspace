import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";
import { env } from "../config/env.js";
import { User } from "../modules/users/user.model.js";

const authenticate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token =
      req.cookies?.accessToken || req.header("authorization")?.split(" ")[1];

    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "unauthorized request" });
    }

    const decoded = jwt.verify(token, env.jwtSecret) as { id: string };
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid access token" });
    }

    req.user = { id: String(user._id), email: user.email, role: user.role };
    next();
  } catch (error) {
    console.log("Error while checking access token", error);
    return res
      .status(401)
      .json({ success: false, message: "Invalid access token" });
  }
};

export { authenticate };
