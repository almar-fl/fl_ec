/**
 * ScheduleCard.jsx
 * ----------------------------------------------------------------------------
 * The big card on the right: selected date as the title, an
 * "All Rooms / Selected Room" switch, and the day's schedule.
 *
 *   All Rooms      -> one RoomScheduleRow per room
 *   Selected Room  -> that room's bookings as full cards,
 *                     or an empty state when it is free all day
 *
 * PROPS
 *   dateKey         selected date key ("2026-10-19")
 *   view            "all" | "selected"
 *   onViewChange    (view) => void
 *   rooms           all rooms
 *   selectedRoom    room object or null
 *   bookingsByRoom  { roomId: bookings of the selected date }
 *   now             current Date
 *
 * TO CHANGE X, EDIT Y
 *   - Switch labels        -> VIEW_OPTIONS below
 *   - Empty state texts    -> the <EmptyState> at the bottom
 *   - Inner spacing        -> the px-6 / p-6 classes
 * ----------------------------------------------------------------------------
 */

import EmptyState from "@/components/feedback/EmptyState";
import Card from "@/components/layout/Card";
import Tabs from "@/components/layout/Tabs";          // adjust if your Tabs lives elsewhere
import { formatLongDate } from "@/utils/date";
import BookingItem from "./BookingItem";
import RoomScheduleRow from "./RoomScheduleRow";

const VIEW_TABS = [
    { id: "all", label: "All Rooms" },
    { id: "selected", label: "Selected Room" },
];

// Gray bar, white active tab (the colors of your Tabs component)
const VIEW_TABS_LOOK = {
    trackBackground: "#f3f4f6",
    activeBackground: "#ffffff",
    activeColor: "#111827",
    inactiveColor: "#9ca3af",
};

export default function ScheduleCard({
    dateKey,
    view,
    onViewChange,
    rooms,
    selectedRoom,
    bookingsByRoom,
    now,
}) {
    const showSelected = view === "selected" && selectedRoom;
    const roomBookings = showSelected ? bookingsByRoom[selectedRoom.id] ?? [] : [];

    return (
        <Card padded={false}>
            {/* ===== Header: date (+ room name) and the switch ===== */}
            <div
                className="flex flex-wrap items-center justify-between gap-3 px-6 py-5 sm:px-7"
                style={{ borderBottom: "1px solid #f3f4f6" }}
            >
                <div className="min-w-0">
                    <h2 className="text-base font-bold" style={{ color: "#111827" }}>
                        {formatLongDate(dateKey)}
                    </h2>
                    {showSelected && (
                        <p
                            className="mt-1 flex items-center gap-2 text-sm font-semibold"
                            style={{ color: "#374151" }}
                        >
                            <span
                                className="h-3 w-3 shrink-0 rounded-full"
                                style={{ background: selectedRoom.color }}
                                aria-hidden="true"
                            />
                            {selectedRoom.name}
                        </p>
                    )}
                </div>

                <Tabs
                    tabs={VIEW_TABS}
                    value={view}
                    onChange={onViewChange}
                    ariaLabel="Show all rooms or the selected room"
                    {...VIEW_TABS_LOOK}
                />
            </div>

            {/* ===== Body (key replays the pop when the view / room changes) ===== */}
            <div
                key={`${view}-${selectedRoom?.id ?? "none"}-${dateKey}`}
                className="tab-pop p-6 sm:p-7"
            >
                {!showSelected && (
                    <div className="flex flex-col gap-4">
                        {rooms.map((room, index) => (
                            <RoomScheduleRow
                                key={room.id}
                                room={room}
                                bookings={bookingsByRoom[room.id] ?? []}
                                now={now}
                                index={index}
                            />
                        ))}
                    </div>
                )}

                {showSelected && roomBookings.length > 0 && (
                    <div className="flex flex-col gap-4">
                        {roomBookings.map((booking) => (
                            <BookingItem key={booking.id} booking={booking} now={now} variant="detail" />
                        ))}
                    </div>
                )}

                {showSelected && roomBookings.length === 0 && (
                    <EmptyState
                        icon="calendar"
                        iconSize={44}
                        title="No bookings for this day"
                        message="This room is available all day"
                        messageColor="#c4c9d4"
                        className="py-10"
                    />
                )}
            </div>
        </Card>
    );
}