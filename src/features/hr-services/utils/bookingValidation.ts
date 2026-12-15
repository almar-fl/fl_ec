/**
 * bookingValidation.js
 * ----------------------------------------------------------------------------
 * Checks the "Book a Room" form. Returns an object of error messages keyed by
 * field (roomId, title, date, start, end, attendees). The key `form` holds a
 * message about the whole request (the room is already taken).
 * An empty object means the request is valid.
 *
 * TO CHANGE X, EDIT Y
 *   - Any message text -> the strings below
 *   - Add a rule       -> add an `errors.field = "..."` line
 * ----------------------------------------------------------------------------
 */

import { formatTime, toDateKey, toTimeKey } from "@/utils/date";

export function validateBooking(values, room, bookings, now = new Date()) {
    const errors: Record<string, string> = {};

    if (!values.roomId || !room) errors.roomId = "Choose a room";
    if (!values.title.trim()) errors.title = "Enter a meeting title";

    // ---- Date and times ----
    if (!values.date) errors.date = "Choose a date";
    else if (values.date < toDateKey(now)) errors.date = "Choose today or a later date";

    if (!values.start) errors.start = "Choose a start time";
    else if (values.date === toDateKey(now) && values.start < toTimeKey(now)) {
        errors.start = "That time has already passed";
    }

    if (!values.end) errors.end = "Choose an end time";
    else if (values.start && values.end <= values.start) errors.end = "Must be after the start time";

    // ---- Attendees ----
    const attendees = Number(values.attendees);
    if (!values.attendees || !Number.isInteger(attendees) || attendees < 1) {
        errors.attendees = "Enter at least 1 attendee";
    } else if (room && attendees > room.capacity) {
        errors.attendees = `This room fits up to ${room.capacity} people`;
    }

    // ---- Clash with an existing booking (only when the basics are valid) ----
    if (!errors.roomId && !errors.date && !errors.start && !errors.end) {
        const clash = bookings.find(
            (b) =>
                b.roomId === values.roomId &&
                b.date === values.date &&
                values.start < b.end &&
                b.start < values.end
        );
        if (clash) {
            errors.form = `${room.name} is already booked from ${formatTime(clash.start)} to ${formatTime(clash.end)} on that day.`;
        }
    }

    return errors;
}