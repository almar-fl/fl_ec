/**
 * useRoomBooking.js
 * ----------------------------------------------------------------------------
 * All the state of the Room Calendar tab in one place.
 *
 * Usage:
 *   const booking = useRoomBooking(ROOMS, BOOKINGS);
 *
 * Returns
 *   now, todayKey          current time / today's date key
 *   selectedDate           date key picked on the calendar (default: today)
 *   setSelectedDate
 *   view                   "all" | "selected"  (All Rooms / Selected Room)
 *   changeView(next)       "selected" with no room picks the first room
 *   selectedRoom           the room object, or null
 *   selectRoom(id)         click a room card; click the same card again to unselect
 *   markers                { dateKey: Set("approved", "pending") } for the calendar dots
 *   bookingsByRoom         { roomId: [bookings of the selected date, by start time] }
 *
 * TO CHANGE X, EDIT Y
 *   - Which room is picked by "Selected Room" when none is chosen -> changeView
 * ----------------------------------------------------------------------------
 */

import { useMemo, useState } from "react";
import { toDateKey } from "@/utils/date";
import useNow from "./useNow";

export default function useRoomBooking(rooms, bookings) {
    const now = useNow();
    const todayKey = toDateKey(now);

    const [selectedDate, setSelectedDate] = useState(() => toDateKey(new Date()));
    const [selectedRoomId, setSelectedRoomId] = useState(null);
    const [view, setView] = useState("all");

    const selectedRoom = rooms.find((room) => room.id === selectedRoomId) ?? null;

    // Calendar dots: which statuses exist on each date (all rooms)
    const markers = useMemo(() => {
        const result = {};
        bookings.forEach((booking) => {
            (result[booking.date] ??= new Set()).add(booking.status);
        });
        return result;
    }, [bookings]);

    // Bookings of the selected date, grouped by room and sorted by start time
    const bookingsByRoom = useMemo(() => {
        const result = {};
        bookings
            .filter((booking) => booking.date === selectedDate)
            .sort((a, b) => a.start.localeCompare(b.start))
            .forEach((booking) => {
                (result[booking.roomId] ??= []).push(booking);
            });
        return result;
    }, [bookings, selectedDate]);

    const selectRoom = (id) => {
        if (id === selectedRoomId && view === "selected") {
            setSelectedRoomId(null);
            setView("all");
        } else {
            setSelectedRoomId(id);
            setView("selected");
        }
    };

    const changeView = (next) => {
        if (next === "selected" && !selectedRoomId) setSelectedRoomId(rooms[0]?.id ?? null);
        setView(next);
    };

    return {
        now,
        todayKey,
        selectedDate,
        setSelectedDate,
        view,
        changeView,
        selectedRoom,
        selectRoom,
        markers,
        bookingsByRoom,
    };
}