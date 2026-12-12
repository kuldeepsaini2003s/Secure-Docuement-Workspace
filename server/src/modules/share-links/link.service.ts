import { randomBytes } from "crypto";
import { AuthUser } from "../../common/types.js";
import { AppError } from "../../common/app-error.js";
import { ShareLink } from "./link.model.js";
import { Document } from "../documents/document.model.js";
import { authorizeDocument } from "../documents/document.authorize.js";
import { env } from "../../config/env.js";

const generateToken = () => randomBytes(32).toString("base64url");

const createLink = async (
  user: AuthUser,
  documentId: string,
  durationMinutes: number
) => {
  await authorizeDocument(user, documentId, "manage-links");

  if (!durationMinutes || durationMinutes <= 0) {
    throw new AppError(400, "A valid duration is required");
  }

  const token = generateToken();
  const expiresAt = new Date(Date.now() + durationMinutes * 60 * 1000);

  const link = await ShareLink.create({
    token,
    document: documentId,
    createdBy: user.id,
    expiresAt,
  });

  return {
    token: link.token,
    url: `${env.frontendOrigin}/share/${link.token}`,
    expiresAt: link.expiresAt,
  };
};

const listLinks = async (user: AuthUser, documentId: string) => {
  await authorizeDocument(user, documentId, "manage-links");

  const links = await ShareLink.find({
    document: documentId,
    revokedAt: null,
    expiresAt: { $gt: new Date() },
  }).populate("createdBy", "name");

  return links.map((link) => ({
    token: link.token,
    url: `${env.frontendOrigin}/share/${link.token}`,
    expiresAt: link.expiresAt,
    createdByName: (link.createdBy as any)?.name || "",
  }));
};

const resolveLink = async (token: string) => {
  const link = await ShareLink.findOne({ token });

  if (!link || link.revokedAt || link.expiresAt <= new Date()) {
    throw new AppError(404, "This link has expired");
  }

  const document = await Document.findOne({
    _id: link.document,
    deletedAt: null,
  });

  if (!document) {
    throw new AppError(404, "This link has expired");
  }

  return {
    filename: document.filename,
    type: document.type,
    expiresAt: link.expiresAt,
    downloadUrl: `/api/share-links/${token}/download`,
  };
};

const resolveLinkStream = async (token: string) => {
  const link = await ShareLink.findOne({ token });

  if (!link || link.revokedAt || link.expiresAt <= new Date()) {
    throw new AppError(404, "This link has expired");
  }

  const document = await Document.findOne({
    _id: link.document,
    deletedAt: null,
  });

  if (!document) {
    throw new AppError(404, "This link has expired");
  }

  const version = document.versions.find(
    (v: any) => String(v._id) === String(document.currentVersion)
  );

  if (!version) {
    throw new AppError(404, "Version not found");
  }

  return { document, storageKey: version.storageKey };
};

const revokeLink = async (user: AuthUser, token: string) => {
  const link = await ShareLink.findOne({ token });

  if (!link) {
    throw new AppError(404, "Link not found");
  }

  await authorizeDocument(user, String(link.document), "manage-links");

  link.revokedAt = new Date();
  await link.save();
};

export { generateToken, createLink, listLinks, resolveLink, resolveLinkStream, revokeLink };
