/**
 * DepartmentStatCard.jsx
 * ----------------------------------------------------------------------------
 * Small white card with a big colored number and a label ("5 / HR").
 * Used by Forms and Policies. It is a button: clicking it filters the list by
 * that department. When `selected`, it gets a border in the department color.
 *
 * PROPS
 *   value     number shown big
 *   label     department name
 *   color     6-digit hex (department color)
 *   selected  true -> colored border
 *   onClick   () => void
 *
 * TO CHANGE X, EDIT Y
 *   - Border thickness  -> the 2px in selectedStyle below
 *   - Grow amount       -> `card-grow` in theme.css
 * ----------------------------------------------------------------------------
 */

import Card from "@/components/layout/Card";

export default function DepartmentStatCard({ value, label, color, selected = false, onClick }) {
    // Ring drawn with box-shadow so the card size never changes.
    const selectedStyle = selected
        ? { boxShadow: `0 0 0 2px ${color}, var(--card-shadow)` }
        : undefined;

    return (
        <Card
            as="button"
            type="button"
            hover="grow"
            padded={false}
            onClick={onClick}
            aria-pressed={selected}
            aria-label={`Show ${label}`}
            className="w-full cursor-pointer"
            style={selectedStyle}
        >
            <span className="flex flex-col items-center justify-center px-4 py-6 text-center">
                <span className="text-3xl font-bold leading-none" style={{ color }}>
                    {value}
                </span>
                <span className="mt-3 text-xs font-bold" style={{ color: "#4b5563" }}>
                    {label}
                </span>
            </span>
        </Card>
    );
}