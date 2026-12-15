/**
 * bookings.data.js
 * ----------------------------------------------------------------------------
 * STATIC data for Room Booking: existing bookings.
 * Later this file is replaced by an API call in features/hr-services/services/.
 *
 * FIELDS
 *   roomId      id from rooms.data.js
 *   date        "YYYY-MM-DD"
 *   start / end "HH:mm" (24-hour)
 *   status      "approved" | "pending"
 *               ("Expired" is NOT stored: it is worked out from the date and
 *                end time, see getBookingStatus in utils/bookingDates.js)
 *
 * The bookings dated today are only there so you can see the Expired look.
 * Dates are fixed, so change them to the current month to see the dots.
 *
 * TO CHANGE X, EDIT Y
 *   - Dot / badge colors  -> BOOKING_STATUS_COLORS below
 *   - Add a booking       -> copy one object
 * ----------------------------------------------------------------------------
 */

export const BOOKING_STATUS_COLORS = {
    approved: "#059669",
    pending: "#f59e0b",
};

export const BOOKINGS = [
    {
        id: "b1",
        roomId: "cedar",
        title: "Live Check-In Demo — Active Now",
        date: "2026-10-19",
        start: "08:19",
        end: "09:19",
        attendees: 5,
        owner: "You (Demo)",
        department: "Engineering",
        status: "approved",
    },
    {
        id: "b2",
        roomId: "birch",
        title: "Client Prep Meeting",
        date: "2026-10-19",
        start: "07:19",
        end: "08:19",
        attendees: 4,
        owner: "You (Demo)",
        department: "Sales",
        status: "approved",
    },
    {
        id: "b3",
        roomId: "sequoia",
        title: "Quarterly Planning",
        date: "2026-10-20",
        start: "09:00",
        end: "11:00",
        attendees: 18,
        owner: "Maria Santos",
        department: "Operations",
        status: "approved",
    },
    {
        id: "b4",
        roomId: "maple",
        title: "Vendor Workshop",
        date: "2026-10-21",
        start: "13:00",
        end: "15:30",
        attendees: 22,
        owner: "Paolo Reyes",
        department: "Finance",
        status: "pending",
    },
    {
        id: "b5",
        roomId: "oak",
        title: "New Hire Orientation",
        date: "2026-10-22",
        start: "09:00",
        end: "12:00",
        attendees: 35,
        owner: "HR Team",
        department: "HR",
        status: "pending",
    },
    {
        id: "b6",
        roomId: "cedar",
        title: "Team Retrospective",
        date: "2026-10-24",
        start: "10:00",
        end: "11:00",
        attendees: 8,
        owner: "Anna Cruz",
        department: "Engineering",
        status: "approved",
    },
    {
        id: "b7",
        roomId: "willow",
        title: "Interview Panel",
        date: "2026-10-26",
        start: "14:00",
        end: "16:00",
        attendees: 3,
        owner: "HR Team",
        department: "HR",
        status: "pending",
    },
];