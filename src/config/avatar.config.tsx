/**
 * avatar.config.js
 * ---------------------------------------------------------------
 * PURPOSE: The avatar's FALLBACK values and the options a page can
 * choose from. Nothing here is forced on a page: any prop the page
 * passes to <ProfileAvatar> wins; anything it leaves out uses the
 * default below.
 *
 * TO CHANGE X, EDIT Y
 *  - What is used when a page passes nothing -> AVATAR_DEFAULTS
 *  - Named sizes (size="lg")                 -> AVATAR_SIZES
 *  - Named shapes (shape="circle")           -> AVATAR_SHAPES
 *  - Add a new look (variant="...")          -> AVATAR_VARIANTS
 *
 * A variant is a function: ({ color, borderWidth }) => { initials, photo }
 *  - initials : styles when showing initials
 *  - photo    : styles behind / around the photo
 * ---------------------------------------------------------------
 */
import { mixWithWhite } from "@/utils/color";

export const AVATAR_DEFAULTS = Object.freeze({
    color: "#10b981",
    variant: "outline",
    shape: "squircle",
    size: "md",
    borderWidth: "2px",
    initialsRatio: 0.36, // initials font size = 36% of the avatar size
});

// Named sizes. A page can also pass any CSS length ("70px", "4.375rem") or a number (= px).
export const AVATAR_SIZES = Object.freeze({
    xs: "1.75rem",
    sm: "2.25rem",
    md: "2.75rem",
    lg: "3.5rem",
    xl: "4.375rem",
    "2xl": "6rem",
});

export const AVATAR_SHAPES = Object.freeze({
    squircle: "30%",
    circle: "50%",
    square: "0.5rem",
});

export const AVATAR_VARIANTS = Object.freeze({
    // Border + light background, colored initials
    outline: ({ color, borderWidth }) => {
        const border = `${borderWidth} solid ${color}`;
        const background = mixWithWhite(color, 12);
        return {
            initials: { background, color, border },
            photo: { background, border },
        };
    },

    // Filled color, white initials
    solid: ({ color }) => ({
        initials: { background: color, color: "#fff", border: "none" },
        photo: { background: color, border: "none" },
    }),

    // Gradient fill, white initials
    gradient: ({ color }) => ({
        initials: {
            background: `linear-gradient(135deg, ${color}, ${mixWithWhite(color, 65)})`,
            color: "#fff",
            border: "none",
        },
        photo: { background: color, border: "none" },
    }),
});

/** Turns a size preset name, a number (px) or a CSS length into a CSS length. */
export function resolveAvatarSize(size) {
    if (size === undefined || size === null || size === "") return AVATAR_SIZES[AVATAR_DEFAULTS.size];
    if (typeof size === "number") return `${size}px`;
    return AVATAR_SIZES[size] ?? size;
}