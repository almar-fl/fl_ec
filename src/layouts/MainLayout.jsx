import { Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { PageLoader } from "@/components";
import { useCurrentRoute } from "@/hooks/useCurrentRoute";
import { useMobileSidebar } from "@/hooks/useMobileSidebar";
import { usePageTitle } from "@/hooks/usePageTitle";
import { cn } from "@/utils/cn";
import Footer from "./Footer";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

/**
 * App shell: sidebar + fixed top bar + scrollable content area + footer.
 * The current page renders where <Outlet /> is.
 *
 * Responsive behavior (breakpoint: lg = 1024px):
 *  - desktop: sidebar always visible, content offset by its width
 *  - smaller: sidebar is a drawer opened from the top bar's menu button
 *
 * The footer is hidden on routes marked hideFooter (Coming Soon and
 * Not Found pages); see app/router/routes.config.js.
 */
export default function MainLayout() {
    // Keep the browser tab title in sync with the current route
    const { title, hideFooter } = useCurrentRoute();
    usePageTitle(title);

    // Drawer state (small screens only)
    const sidebar = useMobileSidebar();

    const { pathname } = useLocation();

    return (
        <div
            className="min-h-dvh bg-brand-50/70"
            // The background lives here, NOT in individual pages.
            // Change the colors in style/theme.css (--page-background).
            style={{
                backgroundAttachment: "fixed",
            }}
        >
            {/* Layers: top bar (z-20) < overlay (z-30) < sidebar (z-40) */}
            <Sidebar isOpen={sidebar.isOpen} onClose={sidebar.close} />
            <TopBar onMenuClick={sidebar.open} />

            {/* Dimmed backdrop behind the open drawer. Tapping it closes the drawer.
          Hidden entirely on desktop (lg:hidden). */}
            <div
                onClick={sidebar.close}
                aria-hidden="true"
                className={cn(
                    "fixed inset-0 z-30 bg-slate-900/40 transition-opacity duration-300 lg:hidden",
                    sidebar.isOpen ? "opacity-100" : "pointer-events-none opacity-0"
                )}
            />

            {/* Full-height column: content on top, footer at the bottom.
          The sidebar offset only applies from lg up. */}
            <main className="flex min-h-dvh flex-col pt-(--topbar-height) lg:ml-(--sidebar-width)">
                {/* min-h-0 lets this area shrink; flex-1 pushes the footer down */}
                <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-8">
                    <Suspense fallback={<PageLoader />}>
                        {/* Whole-page pop on every route. key={pathname} re-mounts this wrapper
                        on each route change, so the pop replays whenever a page opens.
                        flex flex-1 flex-col keeps pages filling the height, so the status
                        pages stay centered. */}
                        <div key={pathname} className="page-pop flex flex-1 flex-col">
                            <Outlet />
                        </div>
                    </Suspense>
                </div>

                {/* No footer on Coming Soon / Not Found pages */}
                {!hideFooter && <Footer />}
            </main>
        </div>
    );
}