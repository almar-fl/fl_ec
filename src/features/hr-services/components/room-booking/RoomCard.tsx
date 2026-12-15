/**
 * RoomCard.jsx
 * ----------------------------------------------------------------------------
 * One room in the "ROOMS" list: name, capacity badge, building and floor,
 * and amenity chips. Colored top border (the room's color).
 * It is a button: clicking selects the room (ring in its color).
 * Hover: grows slightly (hover="grow" -> `card-grow` in theme.css).
 *
 * PROPS
 *   room       one object from rooms.data.js
 *   selected   true -> ring in the room's color
 *   onSelect   (roomId) => void
 *   index      position in the list (pop-in delay)
 *
 * TO CHANGE X, EDIT Y
 *   - Overall size                 -> the p-4 on the inner <span>, text-sm on the name
 *   - Amenities shown before "+N"  -> MAX_AMENITIES below
 *   - Amenity icons                -> amenityIcon below
 *   - Top border thickness         -> the 4px in `borderTop`
 *   - Selected ring thickness      -> the 2px in `boxShadow`
 * ----------------------------------------------------------------------------
 */

import { Building2, Monitor, SquarePen, Users } from "lucide-react";
import Card from "@/components/layout/Card";
import { withAlpha } from "@/utils/color";

const MAX_AMENITIES = 3;

// Whiteboard gets a pencil icon, everything else a screen icon
const amenityIcon = (name) => (name === "Whiteboard" ? SquarePen : Monitor);

const CHIP_CLASSES = "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.65rem]";
const CHIP_STYLE = { background: "#f3f4f6", color: "#4b5563" };

export default function RoomCard({ room, selected = false, onSelect, index = 0 }) {
    const visible = room.amenities.slice(0, MAX_AMENITIES);
    const extra = room.amenities.length - visible.length;

    // Build the style without undefined keys (Card would otherwise lose its default shadow)
    const style: any = { borderTop: `4px solid ${room.color}`, "--domino-index": index };
    if (selected) style.boxShadow = `0 0 0 2px ${room.color}, var(--card-shadow)`;

    return (
        <Card
            as="button"
            type="button"
            hover="grow"
            padded={false}
            onClick={() => onSelect?.(room.id)}
            aria-pressed={selected}
            aria-label={`${room.name}, capacity ${room.capacity}`}
            className="domino-pop w-full cursor-pointer text-left"
            style={style}
        >
            <span className="block p-4">
                {/* ---- Name + capacity ---- */}
                <span className="flex items-start justify-between gap-3">
                    <span className="text-sm font-bold" style={{ color: "#111827" }}>
                        {room.name}
                    </span>
                    <span
                        className="inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.7rem] font-bold"
                        style={{ background: withAlpha(room.color, 0.1), color: room.color }}
                    >
                        <Users size={11} aria-hidden="true" />
                        {room.capacity}
                    </span>
                </span>

                {/* ---- Building + floor ---- */}
                <span className="mt-0.5 flex items-center gap-1.5 text-[0.7rem]" style={{ color: "#6b7280" }}>
                    <Building2 size={11} aria-hidden="true" />
                    {room.building} · Floor {room.floor}
                </span>

                {/* ---- Amenities ---- */}
                <span className="mt-2.5 flex flex-wrap gap-1.5">
                    {visible.map((name) => {
                        const Icon = amenityIcon(name);
                        return (
                            <span key={name} className={CHIP_CLASSES} style={CHIP_STYLE}>
                                <Icon size={10} aria-hidden="true" />
                                {name}
                            </span>
                        );
                    })}
                    {extra > 0 && (
                        <span className={CHIP_CLASSES} style={{ ...CHIP_STYLE, color: "#9ca3af" }}>
                            +{extra}
                        </span>
                    )}
                </span>
            </span>
        </Card>
    );
}