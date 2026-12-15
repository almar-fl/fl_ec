import { Check, Trash2 } from "lucide-react";
import { getNavColor } from "@/style/navColors";
import { formatTimeAgo } from "@/utils/date";
import {
    DEFAULT_NOTIFICATION_TYPE,
    NOTIFICATION_TYPES,
} from "../config/notificationTypes";

// Delete button uses the red ("rose") tone
const DANGER = getNavColor("rose");

/**
 * One row of the notifications panel.
 *  - unread: tinted background + colored dot
 *  - click / Enter / Space: marks it as read
 *  - hover (or always on touch): check (unread only) and trash buttons
 * Sizes are in px, so the 20px root font size doesn't change them.
 *
 * Props: notification, onRead(id), onRemove(id)
 */
export default function NotificationItem({ notification, onRead, onRemove }) {
    const { id, type, title, message, createdAt, read } = notification;
    const { icon: Icon, color } =
        NOTIFICATION_TYPES[type] ?? DEFAULT_NOTIFICATION_TYPE;
    const tone = getNavColor(color);

    // Keyboard support for the row. Ignore keys pressed on the inner buttons.
    const handleKeyDown = (e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onRead(id);
        }
    };

    return (
        <div
            role="button"
            tabIndex={0}
            onClick={() => onRead(id)}
            onKeyDown={handleKeyDown}
            className={`notif-row group relative flex cursor-pointer gap-[12px] px-[16px] py-[14px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-300 ${read ? "hover:bg-slate-50" : ""
                }`}
            // Unread rows get a light tint of the type's color
            style={read ? undefined : { backgroundColor: tone.tint }}
        >
            {/* Unread dot (at the icon's bottom-left corner) */}
            {!read && (
                <span
                    aria-hidden="true"
                    className="absolute rounded-full"
                    style={{
                        left: 6,
                        top: 48,
                        width: 8,
                        height: 8,
                        backgroundColor: tone.main,
                    }}
                />
            )}

            {/* Icon */}
            <span
                className="flex shrink-0 items-center justify-center rounded-full"
                style={{
                    width: 44,
                    height: 44,
                    backgroundColor: tone.soft,
                    color: tone.main,
                }}
            >
                <Icon size={20} />
            </span>

            {/* Text */}
            <div className="min-w-0 flex-1">
                {/* pr-[72px] leaves room for the hover buttons */}
                <p
                    className={`pr-[72px] text-[16px] leading-snug text-slate-900 ${read ? "font-medium" : "font-semibold"
                        }`}
                >
                    {title}
                </p>
                <p className="mt-[2px] text-[14px] leading-snug text-slate-500">
                    {message}
                </p>
                <p className="mt-[4px] text-[12px] text-slate-400">
                    {formatTimeAgo(createdAt)}
                </p>
            </div>

            {/* Action buttons (visibility: .notif-actions in theme.css) */}
            <div className="notif-actions absolute right-[14px] top-[12px] flex gap-[6px]">
                {!read && (
                    <button
                        type="button"
                        title="Mark as read"
                        aria-label="Mark as read"
                        onClick={(e) => {
                            e.stopPropagation();
                            onRead(id);
                        }}
                        className="clickable-grow flex items-center justify-center rounded-full"
                        style={{
                            width: 28,
                            height: 28,
                            backgroundColor: tone.soft,
                            color: tone.main,
                        }}
                    >
                        <Check size={14} />
                    </button>
                )}
                <button
                    type="button"
                    title="Delete"
                    aria-label="Delete notification"
                    onClick={(e) => {
                        e.stopPropagation();
                        onRemove(id);
                    }}
                    className="clickable-grow flex items-center justify-center rounded-full"
                    style={{
                        width: 28,
                        height: 28,
                        backgroundColor: DANGER.soft,
                        color: DANGER.main,
                    }}
                >
                    <Trash2 size={14} />
                </button>
            </div>
        </div>
    );
}