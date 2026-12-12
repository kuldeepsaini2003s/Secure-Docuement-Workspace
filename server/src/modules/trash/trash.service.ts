import { AuthUser } from "../../common/types.js";
import { AppError } from "../../common/app-error.js";
import { Document } from "../documents/document.model.js";
import { Share } from "../sharing/share.model.js";
import { ShareLink } from "../share-links/link.model.js";
import { authorizeDocument } from "../documents/document.authorize.js";
import { removeFile } from "../../infrastructure/storage.service.js";

const listTrash = async (user: AuthUser) => {
  let query: Record<string, unknown>;

  if (user.role === "admin") {
    query = { deletedAt: { $ne: null } };
  } else {
    const shares = await Share.find({ principal: user.id }).select("document");
    const sharedDocumentIds = shares.map((share) => share.document);

    query = {
      deletedAt: { $ne: null },
      $or: [{ owner: user.id }, { _id: { $in: sharedDocumentIds } }],
    };
  }

  const documents = await Document.find(query)
    .populate("deletedBy", "name")
    .sort({ deletedAt: -1 });

  return documents.map((document) => {
    const isOwner = String(document.owner) === user.id;
    const canManage = isOwner || user.role === "admin";
    return {
      id: String(document._id),
      filename: document.filename,
      type: document.type,
      deletedByName: (document.deletedBy as any)?.name || "",
      deletedAt: document.deletedAt,
      canManage,
    };
  });
};

const restoreDocument = async (user: AuthUser, documentId: string) => {
  const document = await authorizeDocument(user, documentId, "restore", {
    includeDeleted: true,
  });
  document.deletedAt = null;
  document.deletedBy = null;
  await document.save();
};

const permanentlyDeleteDocument = async (user: AuthUser, documentId: string) => {
  const document = await authorizeDocument(user, documentId, "delete", {
    includeDeleted: true,
  });

  if (!document.deletedAt) {
    throw new AppError(400, "Document must be in trash before permanent deletion");
  }

  for (const version of document.versions) {
    await removeFile(version.storageKey);
  }

  await Share.deleteMany({ document: documentId });
  await ShareLink.deleteMany({ document: documentId });
  await Document.deleteOne({ _id: documentId });
};

export { listTrash, restoreDocument, permanentlyDeleteDocument };
