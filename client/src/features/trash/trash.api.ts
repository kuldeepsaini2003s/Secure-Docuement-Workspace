import { api } from "../../lib/api.js";

const listTrash = () => api.get("/trash");

const restoreDocument = (id: string) => api.post(`/trash/${id}/restore`);

const purgeDocument = (id: string) => api.delete(`/trash/${id}`);

export { listTrash, restoreDocument, purgeDocument };
