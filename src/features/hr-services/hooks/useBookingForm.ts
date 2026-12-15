/**
 * useBookingForm.js
 * ----------------------------------------------------------------------------
 * State, validation and submit for the "Book a Room" form.
 *
 * Usage:
 *   const { values, errors, room, setField, submit } = useBookingForm({
 *       rooms, bookings, defaultDate, defaultRoomId, onSubmit,
 *   });
 *
 * Returns
 *   values              { roomId, title, date, start, end, attendees, notes } (all strings)
 *   errors              messages per field (see bookingValidation.js)
 *   room                the selected room object
 *   setField(name, v)   change a field (also clears its error)
 *   submit(event)       validates; if valid calls onSubmit with the request
 *
 * TO CHANGE X, EDIT Y
 *   - Starting values (times, attendees) -> the useState below
 *   - What is sent on submit             -> the object passed to onSubmit
 * ----------------------------------------------------------------------------
 */

import { useState } from "react";
import { validateBooking } from "@/features/hr-services/utils/bookingValidation";

export default function useBookingForm({ rooms, bookings, defaultDate, defaultRoomId, onSubmit }) {
    const [values, setValues] = useState(() => ({
        roomId: defaultRoomId ?? rooms[0]?.id ?? "",
        title: "",
        date: defaultDate ?? "",
        start: "09:00",
        end: "10:00",
        attendees: "2",
        notes: "",
    }));
    const [errors, setErrors] = useState<Record<string, any>>({});

    const room = rooms.find((item) => item.id === values.roomId) ?? null;

    const setField = (name, value) => {
        setValues((current) => ({ ...current, [name]: value }));
        // Typing in a field clears its error and the "room is taken" message
        setErrors((current) =>
            current[name] || current.form ? { ...current, [name]: undefined, form: undefined } : current
        );
    };

    const submit = (event) => {
        event.preventDefault();
        const found = validateBooking(values, room, bookings);
        setErrors(found);
        if (Object.keys(found).length > 0) return;

        onSubmit?.({
            roomId: values.roomId,
            title: values.title.trim(),
            date: values.date,
            start: values.start,
            end: values.end,
            attendees: Number(values.attendees),
            notes: values.notes.trim(),
        });
    };

    return { values, errors, room, setField, submit };
}