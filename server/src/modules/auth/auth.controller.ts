import { Request, Response, NextFunction } from "express";
import { login, getCurrentUser } from "./auth.service.js";
import { env } from "../../config/env.js";

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/",
  maxAge: env.sessionTtlHours * 60 * 60 * 1000,
};

const loginUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email and password are required" });
    }

    const { token, user } = await login(email, password);

    res
      .status(200)
      .cookie("accessToken", token, cookieOptions)
      .json({ success: true, message: "Logged in successfully", data: user });
  } catch (error) {
    next(error);
  }
};

const logoutUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res
      .status(200)
      .clearCookie("accessToken", { path: "/" })
      .json({ success: true, message: "Logged out successfully" });
  } catch (error) {
    next(error);
  }
};

const currentUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await getCurrentUser(req.user!.id);
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

export { loginUser, logoutUser, currentUser };
