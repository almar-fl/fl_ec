import { useCallback, useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";
import { useLocation } from "react-router-dom";
import { Badge, Button } from "@/components";
import { useDismissable } from "@/hooks/useDismissable";
import { getNavColor } from "@/style/navColors";
import { cn } from "@/utils/cn";
import { useNotifications } from "../hooks/useNotifications";
import NotificationPanel from "./NotificationPanel";

const PANEL_ID = "notifications-panel";

/**
 * Bell button with unread badge + the notifications panel.
 * Used by the top bar. Behavior:
 *  - click the bell: open / close (the bell turns green while open)
 *  - closes on outside click, Esc, the Close button, or when the page changes
 * To make a notification open a page, add a `link` field to the data and
 * navigate inside the onRead handler below.
 */
export default function NotificationMenu() {
    const [open, setOpen] = useState(false);
    const rootRef = useRef(null);
    const { pathname } = useLocation();
    const { notifications, unreadCount, markAsRead, markAllAsRead, remove } =
        useNotifications();

    const close = useCallback(() => setOpen(false), []);

    // Close when the user navigates to another page
    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    useDismissable({ ref: rootRef, isOpen: open, onClose: close });

    return (
        <div ref={rootRef} className="relative">
            <Button
                variant="white"
                size="icon"
                className="relative"
                onClick={() => setOpen((v) => !v)}
                aria-label={`Notifications (${unreadCount} unread)`}
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-controls={PANEL_ID}
                // Solid green while open (inline style beats the white variant)
                style={open ? { backgroundColor: getNavColor("brand").main } : undefined}
            >
                <Bell
                    className={cn("h-4 w-4", open ? "text-white" : "text-slate-600")}
                />
                {unreadCount > 0 && (
                    <Badge className="absolute -right-1 -top-1">{unreadCount}</Badge>
                )}
            </Button>

            {open && (
                <NotificationPanel
                    id={PANEL_ID}
                    notifications={notifications}
                    unreadCount={unreadCount}
                    onRead={markAsRead}
                    onRemove={remove}
                    onMarkAllRead={markAllAsRead}
                    onClose={close}
                />
            )}
        </div>
    );
}