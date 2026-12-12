import { Request, Response, NextFunction } from "express";
import {
  listTrash,
  restoreDocument,
  permanentlyDeleteDocument,
} from "./trash.service.js";

const getTrash = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const documents = await listTrash(req.user!);
    res.status(200).json({ success: true, data: documents });
  } catch (error) {
    next(error);
  }
};

const restore = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await restoreDocument(req.user!, req.params.id);
    res.status(200).json({ success: true, message: "Document restored" });
  } catch (error) {
    next(error);
  }
};

const purge = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await permanentlyDeleteDocument(req.user!, req.params.id);
    res.status(200).json({ success: true, message: "Document deleted permanently" });
  } catch (error) {
    next(error);
  }
};

export { getTrash, restore, purge };
