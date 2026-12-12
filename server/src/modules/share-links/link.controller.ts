import { Request, Response, NextFunction } from "express";
import {
  createLink,
  listLinks,
  resolveLink,
  resolveLinkStream,
  revokeLink,
} from "./link.service.js";
import { openFile } from "../../infrastructure/storage.service.js";

const createShareLink = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { durationMinutes } = req.body;
    const link = await createLink(req.user!, req.params.id, durationMinutes);
    res.status(201).json({ success: true, message: "Link created", data: link });
  } catch (error) {
    next(error);
  }
};

const getShareLinks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const links = await listLinks(req.user!, req.params.id);
    res.status(200).json({ success: true, data: links });
  } catch (error) {
    next(error);
  }
};

const resolveShareLink = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const document = await resolveLink(req.params.token);
    res.status(200).json({ success: true, data: document });
  } catch (error) {
    next(error);
  }
};

const downloadShareLink = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { document, storageKey } = await resolveLinkStream(req.params.token);
    const mime =
      document.type === "pdf"
        ? "application/pdf"
        : document.type === "csv"
        ? "text/csv"
        : "text/plain";
    res.setHeader("Content-Type", mime);
    res.setHeader("Content-Disposition", `inline; filename="${document.filename}"`);
    openFile(storageKey).pipe(res);
  } catch (error) {
    next(error);
  }
};

const revokeShareLink = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await revokeLink(req.user!, req.params.token);
    res.status(200).json({ success: true, message: "Link revoked" });
  } catch (error) {
    next(error);
  }
};

export {
  createShareLink,
  getShareLinks,
  resolveShareLink,
  downloadShareLink,
  revokeShareLink,
};
