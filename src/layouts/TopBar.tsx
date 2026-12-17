import { useState } from "react";
import { ExternalLink, Menu } from "lucide-react";
import { Button } from "@/components";
import { APP_CONFIG } from "@/config/app.config";
import { HR_HUB_URL } from "@/config/auth.config";
import { getApiAccessToken } from "@/services/apiClient";
import alexcyLogo from "@/assets/images/Alexcy Logo.png";
import NotificationMenu from "@/features/notifications/components/NotificationMenu";

/**
 * Fixed top bar (white, with a soft shadow and no border).
 */
export default function TopBar({ onMenuClick }: { onMenuClick?: () => void }) {
    const [openingHrHub, setOpeningHrHub] = useState(false);

    const handleOpenHrHub = async () => {
        if (openingHrHub) return;
        setOpeningHrHub(true);
        try {
            // Prime the shared MSAL localStorage cache with the Hub.Access token
            // before navigating to same-origin /hr-hub/.
            await getApiAccessToken();
        } catch {
            // Proceed anyway; HR Hub will handle sign-in / silent SSO if needed.
        } finally {
            window.location.assign(HR_HUB_URL);
        }
    };

    return (
        <header
            className="fixed left-0 right-0 top-0 z-20 flex h-(--topbar-height) items-center justify-between gap-3 bg-white px-4 sm:px-6 lg:left-(--sidebar-width)"
            style={{ boxShadow: "0 4px 16px rgba(15, 23, 42, 0.10)" }}
        >
            {/* --- Left: menu button + logo + company name --- */}
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <Button
                    variant="white"
                    size="icon"
                    className="shrink-0 lg:hidden"
                    onClick={onMenuClick}
                    aria-label="Open menu"
                >
                    <Menu className="h-4 w-4 text-slate-600" />
                </Button>

                <img
                    src={alexcyLogo}
                    alt={APP_CONFIG.company}
                    className="absolute left-1/2 h-[28px] w-auto -translate-x-1/2
                   shrink-0 select-none object-contain
                   sm:static sm:h-[36px] sm:translate-x-0"
                    draggable={false}
                />

                <span
                    className="hidden min-w-0 truncate text-[20px] font-normal sm:block"
                    style={{ color: "rgb(75, 85, 99)" }}
                >
                    {APP_CONFIG.company}
                </span>
            </div>

            {/* --- Right: temporary HR Hub shortcut + notifications bell --- */}
            <div className="flex shrink-0 items-center gap-3">
                <button
                    type="button"
                    onClick={handleOpenHrHub}
                    disabled={openingHrHub}
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-700 transition-colors hover:bg-emerald-100 disabled:opacity-60"
                >
                    <span>{openingHrHub ? "Opening…" : "HR Hub"}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <NotificationMenu />
            </div>
        </header>
    );
}
