import { api } from "../../lib/api.js";

const listUsers = () => api.get("/users");

const changeRole = (id: string, role: string) =>
  api.patch(`/users/${id}/role`, { role });

export { listUsers, changeRole };
