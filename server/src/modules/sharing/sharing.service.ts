import { AuthUser, AccessLevel } from "../../common/types.js";
import { AppError } from "../../common/app-error.js";
import { Share } from "./share.model.js";
import { User } from "../users/user.model.js";
import { authorizeDocument } from "../documents/document.authorize.js";
import { canGrant } from "../documents/document.policy.js";

const listShares = async (user: AuthUser, documentId: string) => {
  await authorizeDocument(user, documentId, "share");

  const shares = await Share.find({ document: documentId }).populate(
    "principal",
    "name email"
  );

  return shares.map((share) => ({
    id: String(share._id),
    principalName:
      (share.principal as any)?.name || (share.principal as any)?.email || "",
    level: share.level,
  }));
};

const grantShare = async (
  user: AuthUser,
  documentId: string,
  principalId: string,
  level: AccessLevel
) => {
  const document = await authorizeDocument(user, documentId, "share");

  if (level !== "view" && level !== "edit") {
    throw new AppError(400, "Level must be view or edit");
  }

  const isOwner = String(document.owner) === user.id;
  if (!canGrant(user.role, isOwner, level)) {
    throw new AppError(403, "You can only grant view access");
  }

  let principal = await User.findOne({ email: principalId.toLowerCase() });
  if (!principal && principalId.length === 24) {
    principal = await User.findById(principalId);
  }
  if (!principal) {
    throw new AppError(404, "User not found");
  }
  if (principal.role === "viewer" && level === "edit") {
    throw new AppError(400, "Viewers cannot be given edit access");
  }

  const share = await Share.findOneAndUpdate(
    { document: documentId, principal: principal._id },
    { $set: { level, grantedBy: user.id } },
    { upsert: true, new: true }
  );

  return {
    id: String(share._id),
    level,
  };
};

const revokeShare = async (
  user: AuthUser,
  documentId: string,
  shareId: string
) => {
  await authorizeDocument(user, documentId, "share");
  await Share.deleteOne({ _id: shareId, document: documentId });
};

export { listShares, grantShare, revokeShare };
