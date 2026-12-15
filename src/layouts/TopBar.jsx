import { Menu } from "lucide-react";
import { Button } from "@/components";
import { APP_CONFIG } from "@/config/app.config";
import alexcyLogo from "@/assets/images/Alexcy Logo.png";

// Notifications are disabled for now. To bring them back, uncomment these
// two imports, the useNotifications() line, and the block marked below.
// import NotificationMenu from "@/features/notifications/components/NotificationMenu";
// import { useNotifications } from "@/features/notifications/hooks/useNotifications";

/**
 * Fixed top bar (white, with a soft shadow and no border).
 *  - left:  menu button (below lg only), Alexcy logo and company name
 *           (the company name is hidden below sm = 640px)
 *  - right: notification bell (disabled for now)
 * Height comes from --topbar-height (style/theme.css).
 *
 * To change the shadow, edit boxShadow on <header>.
 * To change the logo size, edit the h-[28px] / sm:h-[36px] on the <img>.
 * To change the company name, edit APP_CONFIG.company (config/app.config.js).
 *
 * Props:
 *  - onMenuClick  called when the menu (hamburger) button is pressed
 */
export default function TopBar({ onMenuClick }) {
    // const { unreadCount } = useNotifications();

    return (
        <header
            className="fixed left-0 right-0 top-0 z-20 flex h-(--topbar-height) items-center justify-between gap-3 bg-white px-4 sm:px-6 lg:left-(--sidebar-width)"
            // Shadow only, no border. To make it stronger, raise 0.10.
            style={{ boxShadow: "0 4px 16px rgba(15, 23, 42, 0.10)" }}
        >
            {/* --- Left: menu button + logo + company name --- */}
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                {/* Menu button: only on screens below lg */}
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

                {/* Company name: hidden below sm */}
                <span
                    className="hidden min-w-0 truncate text-[20px] font-normal sm:block"
                    style={{ color: "rgb(75, 85, 99)" }}
                >
                    {APP_CONFIG.company}
                </span>
            </div>

            {/* --- Right: notifications (bell + panel) --- DISABLED FOR NOW
            <div className="flex shrink-0 items-center gap-3">
                <NotificationMenu />
            </div>
            */}
        </header>
    );
}