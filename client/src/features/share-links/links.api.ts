import { api } from "../../lib/api.js";

const createLink = (id: string, durationMinutes: number) =>
  api.post(`/documents/${id}/share-links`, { durationMinutes });

const listLinks = (id: string) => api.get(`/documents/${id}/share-links`);

const resolveLink = (token: string) => api.get(`/share-links/${token}`);

const revokeLink = (token: string) => api.delete(`/share-links/${token}`);

export { createLink, listLinks, resolveLink, revokeLink };
