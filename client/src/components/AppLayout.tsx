import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext.js";
import { getCurrentUser, logout } from "../features/auth/auth.api.js";
import { cn } from "../lib/cn.js";

const navItem = ({ isActive }: { isActive: boolean }) =>
  cn(
    "rounded-lg px-3 py-1.5 text-sm transition-colors",
    isActive
      ? "bg-slate-100 text-slate-900"
      : "text-slate-500 hover:text-slate-900"
  );

const AppLayout = () => {
  const navigate = useNavigate();
  const { user, setUser } = useAuth();
  const [ready, setReady] = useState(Boolean(user));

  useEffect(() => {
    if (user) return;
    const load = async () => {
      try {
        const { data } = await getCurrentUser();
        setUser(data?.data);
      } catch (error) {
        navigate("/login");
      } finally {
        setReady(true);
      }
    };
    load();
  }, [user, setUser, navigate]);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.log("Error while logging out", error);
    }
    setUser(null);
    navigate("/login");
  };

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <header className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-5">
        <div className="flex items-center gap-7">
          <span className="text-[15px] font-medium text-slate-900">
            Secure Workspace
          </span>
          <nav className="flex gap-1">
            <NavLink to="/" end className={navItem}>
              Documents
            </NavLink>
            {user?.role !== "viewer" && (
              <NavLink to="/trash" className={navItem}>
                Trash
              </NavLink>
            )}
            {user?.role === "admin" && (
              <NavLink to="/admin" className={navItem}>
                Admin
              </NavLink>
            )}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-600">{user?.name}</span>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
            {user?.role}
          </span>
          <button
            onClick={handleLogout}
            className="text-sm text-slate-500 hover:text-slate-900"
          >
            Sign out
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
