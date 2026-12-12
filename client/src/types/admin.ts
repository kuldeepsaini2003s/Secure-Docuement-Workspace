import { Role } from "./document.js";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}
