/**
 * BookingItem.jsx
 * ----------------------------------------------------------------------------
 * One booking, in two sizes:
 *   variant="compact"  one line under a room (All Rooms view)
 *   variant="detail"   a full card with time, people and owner (Selected Room)
 * An expired booking has a struck-through title and a gray "Expired" badge.
 *
 * PROPS
 *   booking   one object from bookings.data.js
 *   now       current Date (to work out "Expired")
 *   variant   "compact" | "detail"
 *
 * TO CHANGE X, EDIT Y
 *   - Badge colors / texts  -> STATUS_STYLES below
 *   - Left bar color        -> `barColor` below
 * ----------------------------------------------------------------------------
 */

import { Ban, Clock, Users } from "lucide-react";
import { BOOKING_STATUS_COLORS } from "@/features/hr-services/data/bookings.data";
import { getBookingStatus } from "@/features/hr-services/utils/bookingDates";
import { formatTime } from "@/utils/date";
import { withAlpha } from "@/utils/color";

const STATUS_STYLES = {
    expired: { label: "Expired", background: "#f3f4f6", color: "#6b7280" },
    approved: {
        label: "Approved",
        background: withAlpha(BOOKING_STATUS_COLORS.approved, 0.12),
        color: BOOKING_STATUS_COLORS.approved,
    },
    pending: {
        label: "Pending",
        background: withAlpha(BOOKING_STATUS_COLORS.pending, 0.14),
        color: "#d97706",
    },
};

export default function BookingItem({ booking, now, variant = "compact" }) {
    const status = getBookingStatus(booking, now);
    const style = STATUS_STYLES[status];
    const isExpired = status === "expired";
    const barColor = isExpired ? "#d1d5db" : BOOKING_STATUS_COLORS[booking.status];
    const titleStyle = {
        color: isExpired ? "#9ca3af" : "#111827",
        textDecoration: isExpired ? "line-through" : "none",
    };

    const badge = (
        <span
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
            style={{ background: style.background, color: style.color }}
        >
            {variant === "detail" && isExpired && <Ban size={12} aria-hidden="true" />}
            {style.label}
        </span>
    );

    const timeRange = `${formatTime(booking.start)}–${formatTime(booking.end)}`;

    // ---- One line ----
    if (variant === "compact") {
        return (
            <div className="flex items-center gap-3 py-1">
                <span className="h-4 w-1 shrink-0 rounded-full" style={{ background: barColor }} aria-hidden="true" />
                <p className="min-w-0 flex-1 truncate text-sm">
                    <span className="font-semibold" style={titleStyle}>
                        {booking.title}
                    </span>
                    <span className="ml-2 text-xs" style={{ color: "#9ca3af" }}>
                        {timeRange}
                    </span>
                </p>
                {badge}
            </div>
        );
    }

    // ---- Full card ----
    return (
        <div
            className="flex gap-4 rounded-2xl p-4"
            style={{ background: "#f9fafb", border: "1px solid #eef0f3" }}
        >
            <span className="w-1 shrink-0 rounded-full" style={{ background: barColor }} aria-hidden="true" />
            <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                    <p className="min-w-0 text-sm font-bold" style={titleStyle}>
                        {booking.title}
                    </p>
                    {badge}
                </div>
                <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs" style={{ color: "#4b5563" }}>
                    <span className="inline-flex items-center gap-1.5">
                        <Clock size={13} aria-hidden="true" />
                        {formatTime(booking.start)} – {formatTime(booking.end)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <Users size={13} aria-hidden="true" />
                        {booking.attendees}
                    </span>
                </p>
                <p className="mt-1 text-xs" style={{ color: "#9ca3af" }}>
                    {[booking.owner, booking.department].filter(Boolean).join(" · ")}
                </p>
            </div>
        </div>
    );
}