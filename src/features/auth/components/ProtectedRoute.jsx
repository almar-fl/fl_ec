import { Navigate, Outlet } from "react-router-dom";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "../hooks/useAuth";
import AuthLoading from "./AuthLoading";

/**
 * Wraps every page that needs a signed-in user.
 *  - still checking / signing in silently: loader
 *  - not signed in: redirect to the Login page
 *  - signed in: render the page
 */
export default function ProtectedRoute() {
    const { status } = useAuth();

    if (status === "loading") return <AuthLoading />;
    if (status !== "authenticated") return <Navigate to={ROUTES.LOGIN} replace />;
    return <Outlet />;
}