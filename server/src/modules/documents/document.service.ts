import { AuthUser } from "../../common/types.js";
import { AppError } from "../../common/app-error.js";
import { resolveFileType } from "../../common/file-type.js";
import { Document } from "./document.model.js";
import {
  authorizeDocument,
  visibleDocumentsFilter,
} from "./document.authorize.js";
import { Share } from "../sharing/share.model.js";
import { can } from "./document.policy.js";
import { saveFile, openFile } from "../../infrastructure/storage.service.js";

const toSummary = (document: any, user: AuthUser, grants: string[] = []) => {
  const isOwner = String(document.owner?._id || document.owner) === user.id;
  const levels = grants as any;
  return {
    id: String(document._id),
    filename: document.filename,
    ownerName: document.owner?.name || "",
    type: document.type,
    size: document.versions?.[document.versions.length - 1]?.size || 0,
    updatedAt: document.updatedAt,
    canDownload: can(user.role, isOwner, levels, "download"),
    canEdit: can(user.role, isOwner, levels, "upload-version"),
    canShare: can(user.role, isOwner, levels, "share"),
    canDelete: can(user.role, isOwner, levels, "delete"),
  };
};

const listDocuments = async (
  user: AuthUser,
  filters: { search?: string; type?: string }
) => {
  const visibility = await visibleDocumentsFilter(user);
  const query: Record<string, unknown> = { ...visibility };

  if (filters.type) {
    query.type = filters.type;
  }
  if (filters.search) {
    query.filename = { $regex: filters.search, $options: "i" };
  }

  const documents = await Document.find(query)
    .populate("owner", "name")
    .sort({ updatedAt: -1 });

  const shares = await Share.find({
    document: { $in: documents.map((d) => d._id) },
    principal: user.id,
  }).select("document level");

  const grantsByDocument: Record<string, string[]> = {};
  for (const share of shares) {
    const key = String(share.document);
    (grantsByDocument[key] ||= []).push(share.level as string);
  }

  return documents.map((document) =>
    toSummary(document, user, grantsByDocument[String(document._id)] || [])
  );
};

const createDocument = async (user: AuthUser, file?: Express.Multer.File) => {
  if (user.role === "viewer") {
    throw new AppError(403, "Viewers cannot upload documents");
  }
  if (!file) {
    throw new AppError(400, "A file is required");
  }

  const { type } = resolveFileType(file);
  if (!type) {
    throw new AppError(400, "Only PDF, CSV and TXT files up to 5 MB are allowed");
  }

  const { storageKey, checksum } = await saveFile(file.buffer);

  const document = await Document.create({
    filename: file.originalname,
    owner: user.id,
    type,
    versions: [
      {
        versionNumber: 1,
        size: file.size,
        storageKey,
        checksum,
        uploadedBy: user.id,
      },
    ],
  });

  document.currentVersion = (document.versions[0] as any)._id;
  await document.save();

  return toSummary(document, user);
};

const getDocument = async (user: AuthUser, documentId: string) => {
  const document = await authorizeDocument(user, documentId, "read");
  await document.populate("owner", "name");

  const shares = await Share.find({
    document: documentId,
    principal: user.id,
  }).select("level");
  const grants = shares.map((share) => share.level as string);

  return toSummary(document, user, grants);
};

const downloadDocument = async (
  user: AuthUser,
  documentId: string,
  versionId?: string
) => {
  const document = await authorizeDocument(user, documentId, "download");

  const version = versionId
    ? document.versions.find((v: any) => String(v._id) === versionId)
    : document.versions.find(
        (v: any) => String(v._id) === String(document.currentVersion)
      );

  if (!version) {
    throw new AppError(404, "Version not found");
  }

  return {
    filename: document.filename,
    type: document.type,
    stream: openFile(version.storageKey),
  };
};

const softDeleteDocument = async (user: AuthUser, documentId: string) => {
  const document = await authorizeDocument(user, documentId, "delete");
  document.deletedAt = new Date();
  document.deletedBy = user.id as any;
  await document.save();
};

const listVersions = async (user: AuthUser, documentId: string) => {
  const document = await authorizeDocument(user, documentId, "read");
  await document.populate("versions.uploadedBy", "name");

  return document.versions
    .map((version: any) => ({
      id: String(version._id),
      versionNumber: version.versionNumber,
      size: version.size,
      uploadedByName: version.uploadedBy?.name || "",
      uploadedAt: version.uploadedAt,
      isCurrent: String(version._id) === String(document.currentVersion),
    }))
    .sort((a: any, b: any) => b.versionNumber - a.versionNumber);
};

const uploadVersion = async (
  user: AuthUser,
  documentId: string,
  file?: Express.Multer.File
) => {
  await authorizeDocument(user, documentId, "upload-version");

  if (!file) {
    throw new AppError(400, "A file is required");
  }

  const { type } = resolveFileType(file);
  if (!type) {
    throw new AppError(400, "Only PDF, CSV and TXT files up to 5 MB are allowed");
  }

  const { storageKey, checksum } = await saveFile(file.buffer);

  const current = await Document.findById(documentId).select("versions");
  const nextNumber =
    (current?.versions.reduce(
      (max: number, v: any) => Math.max(max, v.versionNumber),
      0
    ) || 0) + 1;

  const updated = await Document.findByIdAndUpdate(
    documentId,
    {
      $push: {
        versions: {
          versionNumber: nextNumber,
          size: file.size,
          storageKey,
          checksum,
          uploadedBy: user.id,
        },
      },
    },
    { new: true }
  );

  const newVersion = updated!.versions[updated!.versions.length - 1] as any;
  updated!.currentVersion = newVersion._id;
  await updated!.save();

  return {
    id: String(newVersion._id),
    versionNumber: newVersion.versionNumber,
    size: newVersion.size,
  };
};

export {
  listDocuments,
  createDocument,
  getDocument,
  downloadDocument,
  softDeleteDocument,
  listVersions,
  uploadVersion,
};
