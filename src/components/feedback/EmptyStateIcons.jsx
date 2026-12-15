/**
 * EmptyStateIcons.jsx
 * ----------------------------------------------------------------------------
 * The built-in icons for <EmptyState>. Each one is an inline SVG, so it looks
 * the same on every device (emoji change between Windows, Mac and Android).
 *
 * HOW THEY ARE USED
 *   <EmptyState icon="folder" />   -> looks the icon up in EMPTY_STATE_ICONS
 *
 * TO CHANGE X, EDIT Y
 *   - Add a new icon   -> write a component like FolderIcon below (it receives
 *                         `size`), then add it to EMPTY_STATE_ICONS
 *   - Icon colors      -> the <stop> colors inside each icon
 * Gradient ids use useId(), so several empty states on one page never clash.
 * ----------------------------------------------------------------------------
 */

import { useId } from "react";

// ===== Open folder (yellow-orange): "No forms found" =====
function FolderIcon({ size }) {
    const id = useId();
    return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <defs>
                <linearGradient id={`${id}-back`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#fbbf24" />
                    <stop offset="1" stopColor="#f59e0b" />
                </linearGradient>
                <linearGradient id={`${id}-front`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#fde68a" />
                    <stop offset="1" stopColor="#fbbf24" />
                </linearGradient>
            </defs>
            {/* Back of the folder (with the tab) */}
            <path
                d="M6 14a4 4 0 0 1 4-4h14l5 5h25a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4Z"
                fill={`url(#${id}-back)`}
            />
            {/* Front flap, slanted like an open folder */}
            <path
                d="M14 27h45q3 0 2.3 3L56 51q-.7 3-4 3H9q-3 0-2.3-3l5-21q.8-3 2.3-3Z"
                fill={`url(#${id}-front)`}
            />
        </svg>
    );
}

// ===== Magnifying glass (blue lens, purple frame): "No positions match your filters" =====
function SearchIcon({ size }) {
    const id = useId();
    return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <defs>
                <linearGradient id={`${id}-frame`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#6d4aa8" />
                    <stop offset="1" stopColor="#8b4f9c" />
                </linearGradient>
                <linearGradient id={`${id}-lens`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#7dd3fc" />
                    <stop offset="1" stopColor="#38bdf8" />
                </linearGradient>
                <linearGradient
                    id={`${id}-handle`}
                    gradientUnits="userSpaceOnUse"
                    x1="40" y1="40" x2="56" y2="56"
                >
                    <stop offset="0" stopColor="#7c4a96" />
                    <stop offset="1" stopColor="#9b5aa6" />
                </linearGradient>
            </defs>
            {/* Handle */}
            <line
                x1="41" y1="41" x2="54" y2="54"
                stroke={`url(#${id}-handle)`}
                strokeWidth="11"
                strokeLinecap="round"
            />
            {/* Lens + frame */}
            <circle cx="26" cy="26" r="20" fill={`url(#${id}-frame)`} />
            <circle cx="26" cy="26" r="16" fill={`url(#${id}-lens)`} />
            {/* Shine */}
            <ellipse cx="19" cy="18" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.7" transform="rotate(-35 19 18)" />
        </svg>
    );
}

// ===== Calendar (blue-purple): "No bookings for this day" =====
function CalendarIcon({ size }) {
    const id = useId();
    return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <defs>
                <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#3b82f6" />
                    <stop offset="1" stopColor="#8b5cf6" />
                </linearGradient>
            </defs>
            {/* Binder tabs */}
            <rect x="18" y="4" width="5" height="10" rx="2.5" fill="#6366f1" />
            <rect x="41" y="4" width="5" height="10" rx="2.5" fill="#6366f1" />
            {/* Calendar body + light page */}
            <rect x="6" y="8" width="52" height="50" rx="10" fill={`url(#${id}-body)`} />
            <rect x="10" y="22" width="44" height="32" rx="6" fill="#e0e7ff" />
            {/* Day dots (4 x 3) */}
            {[30, 38, 46].flatMap((y) =>
                [18, 28, 38, 48].map((x) => (
                    <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" fill="#a5b4fc" />
                ))
            )}
        </svg>
    );
}

// ===== Name -> icon. The key is what pages pass: <EmptyState icon="search" /> =====
export const EMPTY_STATE_ICONS = {
    folder: FolderIcon,
    search: SearchIcon,
    calendar: CalendarIcon,
};