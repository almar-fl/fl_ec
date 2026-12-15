/**
 * BookRoomModal.jsx
 * ----------------------------------------------------------------------------
 * The "Book a Room" popup: Room (with building/floor/capacity strip), Meeting
 * Title, Date, Start/End time, Number of Attendees, Notes, two notices and the
 * Cancel / Submit Request buttons. The body scrolls INSIDE the popup.
 *
 * Built from the reusable parts: Modal + ModalFrame, Select, InputField, Notice.
 * The form is a separate inner component, so it starts fresh every time the
 * popup opens.
 *
 * PROPS
 *   open, onClose
 *   rooms, bookings   lists used for the dropdown and the "already booked" check
 *   defaultDate       date key the form starts with (the day picked on the calendar)
 *   defaultRoomId     room the form starts with
 *   onSubmit          (request) => void   request = { roomId, title, date, start,
 *                                          end, attendees, notes }
 *
 * TO CHANGE X, EDIT Y
 *   - Popup width               -> MODAL_WIDTH below
 *   - Notice texts              -> the two <Notice>s near the bottom
 *   - Check-in minutes (text)   -> "15 minutes" in the warning notice
 *   - Validation rules          -> utils/bookingValidation.js
 * ----------------------------------------------------------------------------
 */

import { useMemo } from "react";
import { MapPin, Timer } from "lucide-react";
import Notice from "@/components/feedback/Notice";
import Modal from "@/components/layout/Modal";
import Button from "@/components/forms/Button";
import DatePicker from "@/components/forms/DatePicker";
import InputField from "@/components/forms/InputField";
import Select from "@/components/forms/Select";
import TimePicker from "@/components/forms/TimePicker";
import ModalFrame from "@/components/layout/ModalFrame";
import useBookingForm from "@/features/hr-services/hooks/useBookingForm";
import { toDateKey } from "@/utils/date";

const MODAL_WIDTH = "27rem";

function BookRoomForm({ onClose, rooms, bookings, defaultDate, defaultRoomId, onSubmit }) {
    const { values, errors, room, setField, submit } = useBookingForm({
        rooms,
        bookings,
        defaultDate,
        defaultRoomId,
        onSubmit,
    });

    const roomOptions = useMemo(
        () => rooms.map((r) => ({ value: r.id, label: `${r.name} (cap. ${r.capacity})` })),
        [rooms]
    );

    return (
        <ModalFrame
            as="form"
            noValidate
            onSubmit={submit}
            title="Book a Room"
            subtitle="Submit a room booking request for admin approval"
            onClose={onClose}
        >
            <div className="flex flex-col gap-7">
                {/* ---- Room + its details ---- */}
                <div className="flex flex-col gap-3">
                    <Select
                        label="Room"
                        options={roomOptions}
                        value={values.roomId}
                        onChange={(v) => setField("roomId", v)}
                        error={errors.roomId}
                    />
                    {room && (
                        <Notice tone="success" size="sm" icon={<MapPin size={14} />}>
                            {room.building} · Floor {room.floor} · Capacity {room.capacity}
                        </Notice>
                    )}
                </div>

                <InputField
                    label="Meeting Title"
                    placeholder="e.g. Q3 Strategy Review"
                    value={values.title}
                    onChange={(v) => setField("title", v)}
                    error={errors.title}
                />

                <DatePicker
                    label="Date"
                    value={values.date}
                    onChange={(v) => setField("date", v)}
                    min={toDateKey()}
                    error={errors.date}
                />

                <div className="grid grid-cols-2 gap-4">
                    <TimePicker
                        label="Start Time"
                        value={values.start}
                        onChange={(v) => setField("start", v)}
                        error={errors.start}
                    />
                    <TimePicker
                        label="End Time"
                        value={values.end}
                        onChange={(v) => setField("end", v)}
                        error={errors.end}
                    />
                </div>

                <InputField
                    type="number"
                    label="Number of Attendees"
                    min={1}
                    max={room?.capacity}
                    value={values.attendees}
                    onChange={(v) => setField("attendees", v)}
                    error={errors.attendees}
                />

                <InputField
                    type="textarea"
                    label="Notes"
                    optional
                    rows={3}
                    placeholder="Any special requirements or setup instructions..."
                    value={values.notes}
                    onChange={(v) => setField("notes", v)}
                />

                {/* ---- Notices ---- */}
                <Notice tone="warning" icon={<Timer size={18} />}>
                    <strong>Check-in required:</strong> Once your booking starts, you have{" "}
                    <strong>15 minutes</strong> to check in. If you don&rsquo;t, the room will be
                    automatically released and marked as available.
                </Notice>

                <Notice tone="info">
                    Your request will be submitted for admin review. You&rsquo;ll see the status
                    reflected in your bookings once it&rsquo;s processed.
                </Notice>

                {/* Shown when the room is already taken at that time */}
                {errors.form && <Notice tone="danger">{errors.form}</Notice>}

                {/* ---- Buttons ---- */}
                <div className="grid grid-cols-2 gap-4">
                    <Button
                        type="button"
                        variant="ghost"
                        size="lg"
                        onClick={onClose}
                        className="justify-center"
                        style={{ background: "#f3f4f6", color: "#111827", paddingBlock: "1rem", borderRadius: "1.5rem" }}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        variant="brand"
                        size="lg"
                        className="justify-center"
                        style={{ paddingBlock: "1rem", borderRadius: "1.5rem" }}
                    >
                        Submit Request
                    </Button>
                </div>
            </div>
        </ModalFrame>
    );
}

export default function BookRoomModal({ open, onClose, ...formProps }: any) {
    return (
        <Modal
            open={open}
            onClose={onClose}
            label="Book a Room"
            layout="custom"
            showClose={false}
            showCircle={false}
            maxWidth={MODAL_WIDTH}
        >
            <BookRoomForm onClose={onClose} {...(formProps as any)} />
        </Modal>
    );
}