import { Navigate, Outlet, useSearchParams } from "react-router-dom";
import { safeRedirect } from "./safeRedirect";
import { useAuth } from "./useAuth";

// Also handles the redirection right after login: the login page re-renders as logged in and lands here.
export default function RequireGuest() {
  const { isAuthenticated } = useAuth();
  const [searchParams] = useSearchParams();

  if (isAuthenticated) {
    return <Navigate to={safeRedirect(searchParams.get("redirect"))} replace />;
  }

  return <Outlet />;
}
