import { AppError } from "../../common/app-error.js";
import { User } from "./user.model.js";

const listUsers = async () => {
  const users = await User.find().select("name email role").sort({ name: 1 });
  return users.map((user) => ({
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
  }));
};

const changeRole = async (actingUserId: string, userId: string, role: string) => {
  if (!["admin", "editor", "viewer"].includes(role)) {
    throw new AppError(400, "Invalid role");
  }

  if (actingUserId === userId) {
    throw new AppError(403, "You cannot change your own role");
  }

  const user = await User.findByIdAndUpdate(
    userId,
    { $set: { role } },
    { new: true }
  ).select("name email role");

  if (!user) {
    throw new AppError(404, "User not found");
  }

  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
  };
};

export { listUsers, changeRole };
