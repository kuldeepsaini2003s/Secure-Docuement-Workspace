import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { env } from "../../config/env.js";
import { User } from "../users/user.model.js";
import { AppError } from "../../common/app-error.js";

const signToken = (payload: { id: string; email: string }) => {
  return jwt.sign(payload, env.jwtSecret, {
    expiresIn: `${env.sessionTtlHours}h`,
  } as jwt.SignOptions);
};

const login = async (email: string, password: string) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new AppError(401, "Invalid email or password");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new AppError(401, "Invalid email or password");
  }

  const token = signToken({ id: String(user._id), email: user.email });

  return {
    token,
    user: {
      id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

const getCurrentUser = async (userId: string) => {
  const user = await User.findById(userId).select("-password");

  if (!user) {
    throw new AppError(401, "Invalid access token");
  }

  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
  };
};

export { login, getCurrentUser };
