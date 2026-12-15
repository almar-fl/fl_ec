import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "@/features/auth/components/ProtectedRoute";
import LoginPage from "@/features/auth/pages/LoginPage";
import { ROUTES } from "@/constants/routes";
import MainLayout from "@/layouts/MainLayout";
import AdminLayout from "@/features/admin/components/AdminLayout";
import NotFoundPage from "@/pages/NotFoundPage";
import { ADMIN_ROUTES, APP_ROUTES } from "./routes.config";

// "/EmployeeConnect" (from vite.config.js `base`, without the trailing slash)
const BASENAME = import.meta.env.BASE_URL;

/**
 * Builds the route tree.
 *  - /Login is public.
 *  - Everything else needs a signed-in user (ProtectedRoute).
 *  - Employee Portal routes render inside MainLayout; /Admin routes render inside AdminLayout.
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
                        <Route path="*" element={<NotFoundPage />} />
                    </Route>

                    <Route path={ROUTES.ADMIN} element={<AdminLayout />}>
                        {ADMIN_ROUTES.map(({ index, path, component: Page }) =>
                            index ? (
                                <Route key="admin-index" index element={<Page />} />
                            ) : (
                                <Route key={path} path={path} element={<Page />} />
                            )
                        )}
                        <Route path="*" element={<NotFoundPage />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
