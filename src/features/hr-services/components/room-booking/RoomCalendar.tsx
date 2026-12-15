/**
 * RoomCalendar.jsx
 * ----------------------------------------------------------------------------
 * Month calendar card: month title with prev/next buttons, weekday labels,
 * the days, a small dot under days that have bookings, and a legend.
 * Clicking a day selects it (green rounded square).
 *
 * PROPS
 *   year, month   month being shown (month 0-11)
 *   cells         from useCalendarMonth (null = empty cell, otherwise date key)
 *   selectedDate  date key of the selected day
 *   todayKey      date key of today (its number is green when not selected)
 *   markers       { dateKey: Set("approved" | "pending") }
 *   onSelect      (dateKey) => void
 *   onPrev/onNext month buttons
 *
 * TO CHANGE X, EDIT Y
 *   - Overall size        -> the p-4 on <Card> and the column width in RoomBookingPage
 *   - Day cell size       -> the h-9 w-9 and text-xs on the day button
 *   - Selected day color  -> ACCENT below
 *   - Dot colors          -> BOOKING_STATUS_COLORS in data/bookings.data.js
 *   - Weekday labels      -> WEEKDAYS below
 * ----------------------------------------------------------------------------
 */

import { ChevronLeft, ChevronRight } from "lucide-react";
import Card from "@/components/layout/Card";
import { BOOKING_STATUS_COLORS } from "@/features/hr-services/data/bookings.data";
import { formatMonthTitle } from "@/utils/date";

const ACCENT = "#059669";
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DOT_ORDER = ["approved", "pending"];
const LEGEND = [
    { id: "approved", label: "Approved" },
    { id: "pending", label: "Pending" },
];

function NavButton({ onClick, label, children }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={label}
            className="clickable-grow flex h-8 w-8 cursor-pointer items-center justify-center rounded-full"
            style={{ background: "#f3f4f6", color: "#374151" }}
        >
            {children}
        </button>
    );
}

export default function RoomCalendar({
    year,
    month,
    cells,
    selectedDate,
    todayKey,
    markers,
    onSelect,
    onPrev,
    onNext,
}) {
    return (
        <Card padded={false} className="p-4">
            {/* ===== Month title + arrows ===== */}
            <div className="flex items-center justify-between">
                <NavButton onClick={onPrev} label="Previous month">
                    <ChevronLeft size={14} aria-hidden="true" />
                </NavButton>
                <h2 className="text-sm font-bold" style={{ color: "#111827" }}>
                    {formatMonthTitle(year, month)}
                </h2>
                <NavButton onClick={onNext} label="Next month">
                    <ChevronRight size={14} aria-hidden="true" />
                </NavButton>
            </div>

            {/* ===== Weekday labels ===== */}
            <div className="mt-4 grid grid-cols-7 text-center">
                {WEEKDAYS.map((day) => (
                    <span key={day} className="text-[0.65rem] font-bold" style={{ color: "#9ca3af" }}>
                        {day}
                    </span>
                ))}
            </div>

            {/* ===== Days ===== */}
            <div className="mt-2 grid grid-cols-7 gap-y-1">
                {cells.map((dateKey, index) => {
                    if (!dateKey) return <span key={`blank-${index}`} />;

                    const isSelected = dateKey === selectedDate;
                    const isToday = dateKey === todayKey;
                    const dots = DOT_ORDER.filter((status) => markers[dateKey]?.has(status));

                    return (
                        <div key={dateKey} className="flex justify-center">
                            <button
                                type="button"
                                onClick={() => onSelect(dateKey)}
                                aria-pressed={isSelected}
                                aria-label={dateKey}
                                className="clickable-grow relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-xs"
                                style={
                                    isSelected
                                        ? { background: ACCENT, color: "#ffffff", fontWeight: 700 }
                                        : {
                                            color: isToday ? ACCENT : "#374151",
                                            fontWeight: isToday ? 700 : 500,
                                        }
                                }
                            >
                                {Number(dateKey.slice(8))}

                                {/* Booking dots (hidden on the selected day) */}
                                {!isSelected && dots.length > 0 && (
                                    <span className="absolute bottom-0.5 flex gap-0.5" aria-hidden="true">
                                        {dots.map((status) => (
                                            <span
                                                key={status}
                                                className="h-1 w-1 rounded-full"
                                                style={{ background: BOOKING_STATUS_COLORS[status] }}
                                            />
                                        ))}
                                    </span>
                                )}
                            </button>
                        </div>
                    );
                })}
            </div>

            {/* ===== Legend ===== */}
            <div
                className="mt-3 flex items-center gap-4 pt-3"
                style={{ borderTop: "1px solid #f3f4f6" }}
            >
                {LEGEND.map(({ id, label }) => (
                    <span
                        key={id}
                        className="flex items-center gap-1.5 text-[0.65rem]"
                        style={{ color: "#6b7280" }}
                    >
                        <span
                            className="h-2 w-2 rounded-full"
                            style={{ background: BOOKING_STATUS_COLORS[id] }}
                            aria-hidden="true"
                        />
                        {label}
                    </span>
                ))}
            </div>
        </Card>
    );
}