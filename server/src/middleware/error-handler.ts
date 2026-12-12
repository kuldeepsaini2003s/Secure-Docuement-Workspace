import { Request, Response, NextFunction } from "express";
import { AppError } from "../common/app-error.js";

const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof AppError) {
    return res
      .status(err.statusCode)
      .json({ success: false, message: err.message });
  }
  console.log("Unhandled error", err);
  return res
    .status(500)
    .json({ success: false, message: "Something went wrong" });
};

export { errorHandler };
