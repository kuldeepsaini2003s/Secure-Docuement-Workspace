import mongoose from "mongoose";
import { AuthUser, AccessLevel, DocumentAction } from "../../common/types.js";
import { AppError } from "../../common/app-error.js";
import { Document } from "./document.model.js";
import { Share } from "../sharing/share.model.js";
import { can } from "./document.policy.js";

const isValidId = (id: string) => mongoose.Types.ObjectId.isValid(id);

const getGrantsForDocument = async (
  documentId: string,
  userId: string
): Promise<AccessLevel[]> => {
  const shares = await Share.find({
    document: documentId,
    principal: userId,
  }).select("level");

  return shares.map((share) => share.level as AccessLevel);
};

const authorizeDocument = async (
  user: AuthUser,
  documentId: string,
  action: DocumentAction,
  options: { includeDeleted?: boolean } = {}
) => {
  if (!isValidId(documentId)) {
    throw new AppError(404, "Document not found");
  }

  const query: Record<string, unknown> = { _id: documentId };
  if (!options.includeDeleted) {
    query.deletedAt = null;
  }

  const document = await Document.findOne(query);

  if (!document) {
    throw new AppError(404, "Document not found");
  }

  const isOwner = String(document.owner) === user.id;
  const grants = await getGrantsForDocument(documentId, user.id);

  if (!can(user.role, isOwner, grants, action)) {
    if (!isOwner && grants.length === 0 && user.role !== "admin") {
      throw new AppError(404, "Document not found");
    }
    throw new AppError(403, "You do not have access to this document");
  }

  return document;
};

const visibleDocumentsFilter = async (user: AuthUser) => {
  if (user.role === "admin") {
    return { deletedAt: null };
  }

  const shares = await Share.find({ principal: user.id }).select("document");
  const sharedDocumentIds = shares.map((share) => share.document);

  return {
    deletedAt: null,
    $or: [{ owner: user.id }, { _id: { $in: sharedDocumentIds } }],
  };
};

export { authorizeDocument, visibleDocumentsFilter };
