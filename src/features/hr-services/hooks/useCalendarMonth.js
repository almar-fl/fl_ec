/**
 * useCalendarMonth.js
 * ----------------------------------------------------------------------------
 * Month navigation for the room calendar.
 *
 * Returns
 *   year, month   the month being shown (month is 0-11)
 *   cells         one entry per grid cell: `null` for the empty cells before
 *                 the 1st, then a date key ("2026-10-19") for every day
 *   goPrev/goNext move one month back / forward
 *
 * The first month shown is the current month in the app timezone.
 * The week starts on Sunday. To start on Monday, shift the result of
 * firstWeekdayOfMonth below and the weekday labels in RoomCalendar.jsx.
 * ----------------------------------------------------------------------------
 */

import { useMemo, useState } from "react";
import {
    daysInMonth,
    firstWeekdayOfMonth,
    makeDateKey,
    parseDateKey,
    toDateKey,
} from "@/utils/date";

export default function useCalendarMonth() {
    const [cursor, setCursor] = useState(() => {
        const { year, month } = parseDateKey(toDateKey());
        return { year, month };
    });

    const cells = useMemo(() => {
        const { year, month } = cursor;
        return [
            ...Array(firstWeekdayOfMonth(year, month)).fill(null),
            ...Array.from({ length: daysInMonth(year, month) }, (_, i) =>
                makeDateKey(year, month, i + 1)
            ),
        ];
    }, [cursor]);

    const goPrev = () =>
        setCursor(({ year, month }) =>
            month === 0 ? { year: year - 1, month: 11 } : { year, month: month - 1 }
        );

    const goNext = () =>
        setCursor(({ year, month }) =>
            month === 11 ? { year: year + 1, month: 0 } : { year, month: month + 1 }
        );

    return { year: cursor.year, month: cursor.month, cells, goPrev, goNext };
}