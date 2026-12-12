export type Role = "admin" | "editor" | "viewer";

export type AccessLevel = "view" | "edit";

export type DocumentAction =
  | "read"
  | "download"
  | "update"
  | "upload-version"
  | "share"
  | "delete"
  | "restore"
  | "manage-links";

export interface AuthUser {
  id: string;
  email: string;
  role: Role;
}

export const ALLOWED_TYPES: Record<string, string> = {
  "application/pdf": "pdf",
  "text/csv": "csv",
  "text/plain": "txt",
};
