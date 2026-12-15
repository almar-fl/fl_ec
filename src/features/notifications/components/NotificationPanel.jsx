import { useRef } from "react";
import { BellOff, Check } from "lucide-react";
import { useScrollFade } from "@/hooks/useScrollFade";
import { getNavColor } from "@/style/navColors";
import NotificationItem from "./NotificationItem";

const BRAND = getNavColor("brand");

/**
 * The dropdown panel: header, scrollable list, footer.
 * Position: fixed under the top bar, right-aligned with the bell (right-4 /
 * sm:right-6 match the top bar's px-4 / sm:px-6). Fixed positioning means
 * it never overflows the screen on phones.
 *
 * To change the panel width, edit the 380px. To change the list height,
 * edit the 420px / 140px in maxHeight.
 *
 * Props: id, notifications, unreadCount, onRead, onRemove, onMarkAllRead, onClose
 */
export default function NotificationPanel({
    id,
    notifications,
    unreadCount,
    onRead,
    onRemove,
    onMarkAllRead,
    onClose,
}) {
    // Soft fades at the top/bottom edge when there is more to scroll
    const listRef = useRef(null);
    const fade = useScrollFade(listRef, notifications.length);

    return (
        <div
            id={id}
            role="dialog"
            aria-label="Notifications"
            className="dropdown-pop fixed right-4 z-50 overflow-hidden rounded-[24px] bg-white sm:right-6"
            style={{
                top: "calc(var(--topbar-height) + 8px)",
                width: "min(380px, calc(100vw - 40px))",
                boxShadow:
                    "0 16px 48px rgba(15, 23, 42, 0.18), 0 2px 8px rgba(15, 23, 42, 0.06)",
            }}
        >
            {/* --- Header --- */}
            <div className="flex items-center gap-[10px] border-b border-slate-100 px-[20px] py-[16px]">
                <h2 className="text-[18px] font-semibold text-slate-900">
                    Notifications
                </h2>

                {unreadCount > 0 && (
                    <span
                        className="rounded-full px-[8px] py-[2px] text-[11px] font-bold text-white"
                        style={{ backgroundColor: "#ef4444" }}
                    >
                        {unreadCount} new
                    </span>
                )}

                {unreadCount > 0 && (
                    <button
                        type="button"
                        onClick={onMarkAllRead}
                        className="clickable-grow ml-auto flex items-center gap-[4px] rounded-full px-[10px] py-[4px] text-[12px] font-semibold"
                        style={{ backgroundColor: BRAND.alpha(0.12), color: BRAND.main }}
                    >
                        <Check size={12} />
                        Mark all read
                    </button>
                )}
            </div>

            {/* --- List (scrolls) --- */}
            <div className="relative">
                <div
                    ref={listRef}
                    className="scrollbar-modern divide-y divide-slate-100 overflow-y-auto"
                    style={{ maxHeight: "min(420px, calc(100dvh - var(--topbar-height) - 140px))" }}
                >
                    {notifications.length === 0 ? (
                        <div className="flex flex-col items-center gap-[8px] px-[20px] py-[40px] text-center text-slate-400">
                            <BellOff size={28} />
                            <p className="text-[14px]">You're all caught up</p>
                        </div>
                    ) : (
                        notifications.map((n) => (
                            <NotificationItem
                                key={n.id}
                                notification={n}
                                onRead={onRead}
                                onRemove={onRemove}
                            />
                        ))
                    )}
                </div>

                {/* Fades (outside the scrolling element so they don't scroll away) */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 transition-opacity duration-200"
                    style={{
                        height: 24,
                        opacity: fade.top ? 1 : 0,
                        background: "linear-gradient(to bottom, #ffffff, rgba(255,255,255,0))",
                    }}
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 transition-opacity duration-200"
                    style={{
                        height: 24,
                        opacity: fade.bottom ? 1 : 0,
                        background: "linear-gradient(to top, #ffffff, rgba(255,255,255,0))",
                    }}
                />
            </div>

            {/* --- Footer --- */}
            <div className="border-t border-slate-100 px-[20px] py-[14px]">
                <button
                    type="button"
                    onClick={onClose}
                    className="text-[14px] text-slate-400 transition-colors hover:text-slate-700"
                >
                    Close
                </button>
            </div>
        </div>
    );
}