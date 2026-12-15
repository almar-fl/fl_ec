/**
 * bookingDates.js
 * ----------------------------------------------------------------------------
 * Booking-specific time logic for Room Booking. The general date helpers
 * (formatLongDate, formatTime, toDateKey...) live in src/utils/date.js.
 *
 * "Expired" and "active" are worked out from the clock, not stored in the
 * data. Both compare date keys and "HH:mm" strings in the app timezone.
 * ----------------------------------------------------------------------------
 */

import { toDateKey, toTimeKey } from "@/utils/date";

// "expired" once the end time has passed, otherwise the stored status
export function getBookingStatus(booking, now) {
    const today = toDateKey(now);
    if (booking.date < today) return "expired";
    if (booking.date === today && booking.end < toTimeKey(now)) return "expired";
    return booking.status;
}

// True while the current time is inside the booking
export function isBookingActive(booking, now) {
    const time = toTimeKey(now);
    return booking.date === toDateKey(now) && booking.start <= time && time <= booking.end;
}