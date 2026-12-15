/**
 * color.js
 * ---------------------------------------------------------------
 * PURPOSE: Small color helpers shared by components that accept a
 * configurable color (avatars, badges...).
 * ---------------------------------------------------------------
 */
const FALLBACK_COLOR = "#10b981";

/** Accepts a CSS color string OR a tone object ({ main }) and returns a CSS color. */
export function resolveColor(color, fallback = FALLBACK_COLOR) {
    if (!color) return fallback;
    return typeof color === "string" ? color : color.main ?? fallback;
}

/** Mixes `percent`% of a color into white (a lighter tint of the same color). */
export function mixWithWhite(color, percent) {
    return `color-mix(in srgb, ${color} ${percent}%, white)`;
}

/**
 * ----------------------------------------------------------------------------
 * Small color helpers shared across features.
 * ----------------------------------------------------------------------------
 */

/** Turns "#10b981" into "rgba(16, 185, 129, 0.12)" (used for tinted backgrounds). */
export function withAlpha(hex, alpha) {
  const n = parseInt(hex.replace("#", ""), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}