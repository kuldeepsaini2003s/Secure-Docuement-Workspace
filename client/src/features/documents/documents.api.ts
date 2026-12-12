import { api } from "../../lib/api.js";

const listDocuments = (params: { search?: string; type?: string }) =>
  api.get("/documents", { params });

const uploadDocument = (formData: FormData) =>
  api.post("/documents", formData);

const deleteDocument = (id: string) => api.delete(`/documents/${id}`);

const listVersions = (id: string) => api.get(`/documents/${id}/versions`);

const uploadVersion = (id: string, formData: FormData) =>
  api.post(`/documents/${id}/versions`, formData);

const viewUrl = (id: string, versionId?: string) => {
  const version = versionId ? `&version=${versionId}` : "";
  return `/api/documents/${id}/download?disposition=inline${version}`;
};

const downloadUrl = (id: string, versionId?: string) => {
  const version = versionId ? `?version=${versionId}` : "";
  return `/api/documents/${id}/download${version}`;
};

export {
  listDocuments,
  uploadDocument,
  deleteDocument,
  listVersions,
  uploadVersion,
  viewUrl,
  downloadUrl,
};
