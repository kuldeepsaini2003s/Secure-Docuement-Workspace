import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.js";
import { Role } from "../../types/document.js";

interface RoleRouteProps {
  allow: Role[];
  children: ReactNode;
}

const RoleRoute = ({ allow, children }: RoleRouteProps) => {
  const { user } = useAuth();

  if (user && !allow.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default RoleRoute;
