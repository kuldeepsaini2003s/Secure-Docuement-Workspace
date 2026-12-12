import { api } from "../../lib/api.js";

const listShares = (id: string) => api.get(`/documents/${id}/shares`);

const grantShare = (
  id: string,
  body: { principalId: string; level: "view" | "edit" }
) => api.post(`/documents/${id}/shares`, body);

const revokeShare = (id: string, shareId: string) =>
  api.delete(`/documents/${id}/shares/${shareId}`);

export { listShares, grantShare, revokeShare };
