import { Navigate, Outlet, useLocation } from "react-router";

import { selectIsAuthenticated, useSessionStore } from "@/entities/session";
import { ROUTES } from "@/shared/config";

export function RequireAuth() {
  const isAuthenticated = useSessionStore(selectIsAuthenticated);
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.login} replace state={{ from: `${location.pathname}${location.search}` }} />;
  }
  return <Outlet />;
}

export function GuestOnly() {
  const isAuthenticated = useSessionStore(selectIsAuthenticated);
  return isAuthenticated ? <Navigate to={ROUTES.trips} replace /> : <Outlet />;
}
