/**
 * CelebrantCard.jsx
 * ---------------------------------------------------------------
 * PURPOSE: One employee card (avatar, name, location).
 * Not clickable, so it only lifts on hover (no press effect).
 * Colors come from the `color` prop (the company's color).
 *
 * AVATAR
 *  A wrapper draws the tinted box + border (the "frame"). Inside it,
 *  <ProfileAvatar> shows the photo (or the initials) with a gap around
 *  it, so the photo never touches the border. The avatar itself has no
 *  background or border of its own.
 *
 * TO CHANGE X, EDIT Y
 *  - Frame size (outer box)     -> FRAME_SIZE
 *  - Gap between photo and border -> FRAME_PADDING
 *  - Frame / photo corner radius -> FRAME_RADIUS / PHOTO_RADIUS
 *  - Letter size (initials)     -> AVATAR_SETTINGS.initialsRatio
 *  - Avatar color               -> features/birthdays/config/companyColors.js
 *  - Hover lift distance        -> .hover-lift in style/theme.css
 *  - Card padding / spacing     -> the className on <Card>
 *  - Name / location text size  -> the classes on the two <p> below
 * ---------------------------------------------------------------
 */
import { MapPin } from "lucide-react";
import { Card, ProfileAvatar } from "@/components";

// ===== Avatar frame (all values in px) =====
const FRAME_SIZE = 60;     // outer tinted box
const FRAME_PADDING = 10;   // gap between the border and the photo
const FRAME_RADIUS = 18;   // outer corners
const PHOTO_RADIUS = 12;   // photo corners (FRAME_RADIUS minus the gap, roughly)

// Photo size = frame minus the gap on both sides (minus 2px for the border).
const PHOTO_SIZE = FRAME_SIZE - FRAME_PADDING * 2 - 2;

// ===== Avatar settings (passed as props to ProfileAvatar) =====
const AVATAR_SETTINGS = {
    size: PHOTO_SIZE,
    shape: "squircle",
    variant: "outline",
    initialsRatio: 0.34, // letter size relative to the photo box
};

export default function CelebrantCard({ celebrant, color }) {
    // The frame: tinted background + border in the company color.
    const frameStyle = {
        flexShrink: 0,
        width: FRAME_SIZE,
        height: FRAME_SIZE,
        boxSizing: "border-box",
        padding: FRAME_PADDING,
        borderRadius: FRAME_RADIUS,
        background: color.alpha(0.1),
        border: `1px solid ${color.alpha(0.2)}`,
    };

    // The avatar inside: no background / border of its own (the frame has them).
    const avatarStyle = {
        borderRadius: PHOTO_RADIUS,
        background: "transparent",
        border: "none",
        boxShadow: "none",
        color: color.main,
    };

    return (
        <Card
            padded={false}
            className="hover-lift flex items-center gap-4 p-5"
            style={{ borderRadius: 22 }}
        >
            {/* ===== Avatar: frame + photo (or initials) ===== */}
            <div style={frameStyle as any}>
                <ProfileAvatar
                    name={celebrant.name}
                    src={celebrant.photoUrl}
                    color={color}
                    {...AVATAR_SETTINGS}
                    style={avatarStyle}
                />
            </div>

            {/* ===== Name + location ===== */}
            <div className="min-w-0">
                <p className="break-words text-[0.85rem] font-bold leading-tight text-black">
                    {celebrant.name}
                </p>
                <p
                    className="mt-1.5 flex items-center gap-1 text-[0.65rem] font-semibold"
                    style={{ color: color.main }}
                >
                    <MapPin size={11} className="shrink-0" />
                    {celebrant.location}
                </p>
            </div>
        </Card>
    );
}