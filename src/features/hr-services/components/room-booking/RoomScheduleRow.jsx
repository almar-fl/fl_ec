/**
 * RoomScheduleRow.jsx
 * ----------------------------------------------------------------------------
 * One room in the "All Rooms" schedule: a tinted block with the room's dot,
 * name, building, capacity and its status ("Available" / "In use"), and the
 * room's bookings of the selected day listed underneath.
 *
 * PROPS
 *   room       one object from rooms.data.js
 *   bookings   that room's bookings on the selected date
 *   now        current Date
 *   index      position in the list (pop-in delay)
 *
 * TO CHANGE X, EDIT Y
 *   - Status colors / texts  -> STATUS below
 *   - Tint strength          -> the 0.06 in withAlpha
 * ----------------------------------------------------------------------------
 */

import { isBookingActive } from "@/features/hr-services/utils/bookingDates";
import { withAlpha } from "@/utils/color";
import BookingItem from "./BookingItem";

const STATUS = {
    available: { label: "Available", color: "#059669" },
    inUse: { label: "In use", color: "#f97316" },
};

export default function RoomScheduleRow({ room, bookings, now, index = 0 }) {
    // "In use" only while a booking is happening right now
    const status = bookings.some((booking) => isBookingActive(booking, now))
        ? STATUS.inUse
        : STATUS.available;

    return (
        <div
            className="domino-pop overflow-hidden rounded-2xl"
            style={{
                background: withAlpha(room.color, 0.06),
                boxShadow: "0 1px 6px rgba(15, 23, 42, 0.07)",
                "--domino-index": index,
            }}
        >
            {/* ---- Room line ---- */}
            <div className="flex items-center gap-3 px-5 py-4">
                <span
                    className="h-3.5 w-3.5 shrink-0 rounded-full"
                    style={{ background: room.color }}
                    aria-hidden="true"
                />
                <p className="min-w-0 flex-1 truncate">
                    <span className="text-sm font-bold" style={{ color: "#111827" }}>
                        {room.name}
                    </span>
                    <span className="ml-2 text-xs" style={{ color: "#9ca3af" }}>
                        {room.building} · cap. {room.capacity}
                    </span>
                </p>
                <span className="shrink-0 text-xs font-bold" style={{ color: status.color }}>
                    {status.label}
                </span>
            </div>

            {/* ---- Bookings of the day ---- */}
            {bookings.length > 0 && (
                <div className="flex flex-col gap-1 px-5 py-3" style={{ background: "rgba(255,255,255,0.75)" }}>
                    {bookings.map((booking) => (
                        <BookingItem key={booking.id} booking={booking} now={now} variant="compact" />
                    ))}
                </div>
            )}
        </div>
    );
}