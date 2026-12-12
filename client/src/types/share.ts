export type AccessLevel = "view" | "edit";

export interface ShareInfo {
  id: string;
  principalName: string;
  level: AccessLevel;
}

export interface ShareLinkInfo {
  token: string;
  url: string;
  expiresAt: string;
  createdByName: string;
}
