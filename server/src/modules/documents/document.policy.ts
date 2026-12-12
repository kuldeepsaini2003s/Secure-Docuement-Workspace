import { Role, AccessLevel, DocumentAction } from "../../common/types.js";

type EffectiveAccess = AccessLevel | "none" | "full";

const rank = (level: AccessLevel | "none"): number => {
  if (level === "edit") return 2;
  if (level === "view") return 1;
  return 0;
};

const resolveEffectiveAccess = (
  role: Role,
  isOwner: boolean,
  grants: AccessLevel[]
): EffectiveAccess => {
  if (role === "admin" || isOwner) {
    return "full";
  }

  let best: AccessLevel | "none" = "none";
  for (const grant of grants) {
    if (rank(grant) > rank(best)) {
      best = grant;
    }
  }

  if (role === "viewer" && best === "edit") {
    return "view";
  }

  return best;
};

const can = (
  role: Role,
  isOwner: boolean,
  grants: AccessLevel[],
  action: DocumentAction
): boolean => {
  const access = resolveEffectiveAccess(role, isOwner, grants);

  if (access === "none") {
    return false;
  }

  switch (action) {
    case "read":
      return true;
    case "download":
      return role !== "viewer";
    case "update":
    case "upload-version":
      return access === "edit" || access === "full";
    case "share":
    case "delete":
    case "restore":
    case "manage-links":
      return access === "full";
    default:
      return false;
  }
};

const canGrant = (role: Role, isOwner: boolean, level: AccessLevel): boolean => {
  if (role === "admin") {
    return true;
  }
  if (isOwner && role === "editor") {
    return level === "view";
  }
  return false;
};

export { resolveEffectiveAccess, can, canGrant };
