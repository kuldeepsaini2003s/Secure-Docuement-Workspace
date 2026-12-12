export type Role = "admin" | "editor" | "viewer";

export type FileType = "pdf" | "csv" | "txt";

export interface DocumentSummary {
  id: string;
  filename: string;
  ownerName: string;
  type: FileType;
  size: number;
  updatedAt: string;
  canDownload: boolean;
  canEdit: boolean;
  canShare: boolean;
  canDelete: boolean;
}

export interface VersionInfo {
  id: string;
  versionNumber: number;
  size: number;
  uploadedByName: string;
  uploadedAt: string;
  isCurrent: boolean;
}

export interface TrashedDocument {
  id: string;
  filename: string;
  type: FileType;
  deletedByName: string;
  deletedAt: string;
  canManage: boolean;
}
