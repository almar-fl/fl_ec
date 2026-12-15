import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "@/features/auth/components/ProtectedRoute";
import LoginPage from "@/features/auth/pages/LoginPage";
import { ROUTES } from "@/constants/routes";
import MainLayout from "@/layouts/MainLayout";
import NotFoundPage from "@/pages/NotFoundPage";
import { APP_ROUTES } from "./routes.config";

// "/EmployeeConnect" (from vite.config.js `base`, without the trailing slash)
const BASENAME = import.meta.env.BASE_URL;

/**
 * Builds the route tree.
 *  - /Login is public.
 *  - Everything else needs a signed-in user (ProtectedRoute), and renders
 *    inside MainLayout (fixed sidebar/top bar) via its <Outlet />.
 * Page routes come from APP_ROUTES (routes.config.js).
 */
export default function AppRouter() {
    return (
        <BrowserRouter basename={BASENAME}>
            <Routes>
                <Route path={ROUTES.LOGIN} element={<LoginPage />} />

                <Route element={<ProtectedRoute />}>
                    <Route element={<MainLayout />}>
                        {APP_ROUTES.map(({ path, component: Page }) => (
                            <Route key={path} path={path} element={<Page />} />
                        ))}
                        {/* Fallback for unknown URLs */}
                        <Route path="*" element={<NotFoundPage />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}