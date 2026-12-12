import { Request, Response, NextFunction } from "express";
import {
  listDocuments,
  createDocument,
  getDocument,
  downloadDocument,
  softDeleteDocument,
  listVersions,
  uploadVersion,
} from "./document.service.js";

const getDocuments = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { search, type } = req.query;
    const documents = await listDocuments(req.user!, {
      search: search as string | undefined,
      type: type as string | undefined,
    });
    res.status(200).json({ success: true, data: documents });
  } catch (error) {
    next(error);
  }
};

const uploadDocument = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const document = await createDocument(req.user!, req.file);
    res.status(201).json({ success: true, message: "Document uploaded", data: document });
  } catch (error) {
    next(error);
  }
};

const getOneDocument = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const document = await getDocument(req.user!, req.params.id);
    res.status(200).json({ success: true, data: document });
  } catch (error) {
    next(error);
  }
};

const download = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { filename, type, stream } = await downloadDocument(
      req.user!,
      req.params.id,
      req.query.version as string | undefined
    );
    const mime =
      type === "pdf" ? "application/pdf" : type === "csv" ? "text/csv" : "text/plain";
    const inline = req.query.disposition === "inline";
    res.setHeader("Content-Type", mime);
    res.setHeader(
      "Content-Disposition",
      `${inline ? "inline" : "attachment"}; filename="${filename}"`
    );
    stream.pipe(res);
  } catch (error) {
    next(error);
  }
};

const deleteDocument = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await softDeleteDocument(req.user!, req.params.id);
    res.status(200).json({ success: true, message: "Document moved to trash" });
  } catch (error) {
    next(error);
  }
};

const getVersions = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const versions = await listVersions(req.user!, req.params.id);
    res.status(200).json({ success: true, data: versions });
  } catch (error) {
    next(error);
  }
};

const addVersion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const version = await uploadVersion(req.user!, req.params.id, req.file);
    res.status(201).json({ success: true, message: "New version uploaded", data: version });
  } catch (error) {
    next(error);
  }
};

export {
  getDocuments,
  uploadDocument,
  getOneDocument,
  download,
  deleteDocument,
  getVersions,
  addVersion,
};
