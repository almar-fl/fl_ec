/**
 * RoomBookingPage.jsx
 * ----------------------------------------------------------------------------
 * HR Services > Room Booking (/hr-services/room-booking).
 * Renders inside MainLayout's <Outlet />, so no sidebar / background / footer.
 *
 * Layout: header (title + "Book a Room") -> tabs (Room Calendar / My Bookings)
 *   Room Calendar tab:
 *     desktop -> left column (340px): calendar + ROOMS list
 *                right column: schedule of the selected day
 *     phones  -> stacked: calendar, schedule, rooms
 *   My Bookings tab: empty state inside a card (the list is built in a later step)
 *
 * HOW IT WORKS
 *   - Click a day          -> the schedule shows that date
 *   - Click a room card    -> switches to "Selected Room" for that room
 *                             (click it again to go back to "All Rooms")
 *   - "Book a Room"        -> opens the popup; a valid request is added as
 *                             "pending" (a yellow dot appears on the calendar)
 *   - Calendar state lives in hooks/useRoomBooking.js
 *
 * TO CHANGE X, EDIT Y
 *   - Rooms / bookings          -> data/rooms.data.js, data/bookings.data.js
 *   - Left column width         -> the 340px in the grid class below
 *   - Tab names / icons         -> TAB_OPTIONS below
 *   - What a submitted request becomes -> handleSubmitBooking below
 * ----------------------------------------------------------------------------
 */

import { useState } from "react";
import { CalendarDays, FolderOpen, Plus } from "lucide-react";
import EmptyState from "@/components/feedback/EmptyState";
import Button from "@/components/forms/Button";
import Card from "@/components/layout/Card";
import Tabs from "@/components/layout/Tabs"; // adjust if your Tabs lives elsewhere
import BookRoomModal from "@/features/hr-services/components/room-booking/BookRoomModal";
import RoomCalendar from "@/features/hr-services/components/room-booking/RoomCalendar";
import RoomCard from "@/features/hr-services/components/room-booking/RoomCard";
import ScheduleCard from "@/features/hr-services/components/room-booking/ScheduleCard";
import { BOOKINGS } from "@/features/hr-services/data/bookings.data";
import { ROOMS } from "@/features/hr-services/data/rooms.data";
import useCalendarMonth from "@/features/hr-services/hooks/useCalendarMonth";
import useRoomBooking from "@/features/hr-services/hooks/useRoomBooking";
import PageHeader from "@/components/layout/PageHeader";

const TAB_OPTIONS = [
    { id: "calendar", label: "Room Calendar", icon: <CalendarDays size={16} /> },
    { id: "bookings", label: "My Bookings", icon: <FolderOpen size={16} /> },
];

// Colors for the main tabs: white bar, green active tab
const TABS_LOOK = {
    trackBackground: "#ffffff",
    activeBackground: "#059669",
    activeColor: "#ffffff",
    inactiveColor: "#6b7280",
};

export default function RoomBookingPage() {
    const [tab, setTab] = useState("calendar");
    const [bookOpen, setBookOpen] = useState(false);
    const [bookings, setBookings] = useState(BOOKINGS);

    const month = useCalendarMonth();
    const booking = useRoomBooking(ROOMS, bookings);

    // TODO (API step): send the request to the server instead of keeping it in state
    const handleSubmitBooking = (request) => {
        setBookings((current) => [
            ...current,
            { id: `req-${Date.now()}`, status: "pending", owner: "You", department: "", ...request },
        ]);
        setBookOpen(false);
    };

    return (
        <div className="w-full">
            {/* ===== Header ===== */}
            <PageHeader
                title="Room Booking"
                subtitle="Reserve a space for your next meeting or event"
                actions={
                    <Button variant="brand" size="lg" onClick={() => setBookOpen(true)}>
                        <Plus size={18} aria-hidden="true" />
                        Book a Room
                    </Button>
                }
            />

            {/* ===== Tabs ===== */}
            <Tabs
                tabs={TAB_OPTIONS}
                value={tab}
                onChange={setTab}
                ariaLabel="Room booking sections"
                className="mt-6"
                style={{ boxShadow: "var(--card-shadow)" }}
                {...TABS_LOOK}
            />

            {/* ===== Tab content (key replays the pop when the tab changes) ===== */}
            <div key={tab} className="tab-pop mt-6">
                {tab === "calendar" ? (
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[400px_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
                        {/* Calendar (left, top) */}
                        <RoomCalendar
                            year={month.year}
                            month={month.month}
                            cells={month.cells}
                            selectedDate={booking.selectedDate}
                            todayKey={booking.todayKey}
                            markers={booking.markers}
                            onSelect={booking.setSelectedDate}
                            onPrev={month.goPrev}
                            onNext={month.goNext}
                        />

                        {/* Schedule (right; on phones it sits under the calendar) */}
                        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
                            <ScheduleCard
                                dateKey={booking.selectedDate}
                                view={booking.view}
                                onViewChange={booking.changeView}
                                rooms={ROOMS}
                                selectedRoom={booking.selectedRoom}
                                bookingsByRoom={booking.bookingsByRoom}
                                now={booking.now}
                            />
                        </div>

                        {/* Rooms list (left, below the calendar) */}
                        <section aria-label="Rooms" className="lg:col-start-1 lg:row-start-2 lg:self-start">
                            <h2
                                className="mb-3 text-xs font-bold uppercase"
                                style={{ color: "#6b7280", letterSpacing: "0.12em" }}
                            >
                                Rooms
                            </h2>
                            <div className="flex flex-col gap-3">
                                {ROOMS.map((room, index) => (
                                    <RoomCard
                                        key={room.id}
                                        room={room}
                                        index={index}
                                        selected={booking.selectedRoom?.id === room.id}
                                        onSelect={booking.selectRoom}
                                    />
                                ))}
                            </div>
                        </section>
                    </div>
                ) : (
                    // TODO (next step): list of the user's own bookings
                    <Card padded={false}>
                        <EmptyState
                            icon="calendar"
                            title="No bookings yet"
                            message="Your reservations will appear here"
                        />
                    </Card>
                )}
            </div>

            {/* ===== Book a Room popup ===== */}
            <BookRoomModal
                open={bookOpen}
                onClose={() => setBookOpen(false)}
                rooms={ROOMS}
                bookings={bookings}
                defaultDate={booking.selectedDate}
                defaultRoomId={booking.selectedRoom?.id}
                onSubmit={handleSubmitBooking}
            />
        </div>
    );
}