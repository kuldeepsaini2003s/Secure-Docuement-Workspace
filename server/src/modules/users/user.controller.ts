import { Request, Response, NextFunction } from "express";
import { listUsers, changeRole } from "./user.service.js";

const getUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await listUsers();
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
};

const updateUserRole = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { role } = req.body;
    const user = await changeRole(req.user!.id, req.params.id, role);
    res
      .status(200)
      .json({ success: true, message: "Role updated", data: user });
  } catch (error) {
    next(error);
  }
};

export { getUsers, updateUserRole };
