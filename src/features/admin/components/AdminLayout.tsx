import { Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Menu, ShieldCheck } from "lucide-react";
import { PageLoader } from "@/components";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useMobileSidebar } from "@/hooks/useMobileSidebar";
import { usePageTitle } from "@/hooks/usePageTitle";
import { cn } from "@/utils/cn";
import AdminSideNav from "./AdminSideNav";

export default function AdminLayout() {
    usePageTitle("Admin Panel");
    const { user } = useAuth();
    const sidebar = useMobileSidebar();
    const { pathname } = useLocation();

    return (
        <div className="min-h-dvh bg-slate-50">
            <AdminSideNav isOpen={sidebar.isOpen} onClose={sidebar.close} />

            {/* Mobile backdrop */}
            <div
                onClick={sidebar.close}
                aria-hidden="true"
                className={cn(
                    "fixed inset-0 z-30 bg-slate-900/50 transition-opacity duration-300 lg:hidden",
                    sidebar.isOpen ? "opacity-100" : "pointer-events-none opacity-0"
                )}
            />

            {/* Top bar */}
            <header className="fixed left-0 right-0 top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-xs sm:px-6 lg:left-(--sidebar-width)">
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={sidebar.open}
                        aria-label="Open admin menu"
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 lg:hidden"
                    >
                        <Menu size={18} />
                    </button>
                    <div className="flex items-center gap-2">
                        <ShieldCheck size={18} className="text-emerald-600" />
                        <span className="text-sm font-extrabold text-slate-900">
                            EmployeeConnect Admin
                        </span>
                    </div>
                </div>
                <div className="text-xs font-semibold text-slate-500">
                    {user?.fullName || user?.name || "Admin"}
                </div>
            </header>

            {/* Main content */}
            <main className="min-h-dvh pt-16 lg:ml-(--sidebar-width)">
                <div className="mx-auto max-w-6xl p-4 sm:p-8">
                    <Suspense fallback={<PageLoader />}>
                        <div key={pathname} className="page-pop">
                            <Outlet />
                        </div>
                    </Suspense>
                </div>
            </main>
        </div>
    );
}
