import { api } from "../../lib/api.js";

const login = (body: { email: string; password: string }) =>
  api.post("/auth/login", body);

const logout = () => api.post("/auth/logout");

const getCurrentUser = () => api.get("/auth/me");

export { login, logout, getCurrentUser };
