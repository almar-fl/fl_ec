/**
 * companyColors.js
 * ---------------------------------------------------------------
 * PURPOSE: Maps each company id (from data/birthdays.data.json) to its
 * color. Every colored part of the Birthdays page (chips, section
 * header, cards, icon box) is derived from this one color.
 *
 * TO CHANGE X, EDIT Y
 *  - A company's color   -> change its [r, g, b] in COMPANY_RGB
 *  - Add a new company   -> add its id (same as in the JSON) here
 *  - Unknown companies   -> use FALLBACK_RGB
 * ---------------------------------------------------------------
 */

// ===== Colors per company id =====
const COMPANY_RGB = {
    "alexcy-corporation": [5, 150, 105], // green
    fldi: [124, 58, 237],                // violet
    flmsc: [239, 68, 68],                // red
    // Not in the current JSON, kept for later:
    lfti: [14, 165, 233],                // sky blue
    flmsi: [245, 158, 11],               // amber
};

const FALLBACK_RGB = [16, 185, 129]; // brand green

// [5, 150, 105] -> "#059669" (6-digit hex, the format FilterChips / withAlpha expect)
function toHex([r, g, b]) {
    return `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

/**
 * Returns { main, hex, alpha(a) } for a company id.
 *  - main     : solid color, e.g. "rgb(124, 58, 237)"
 *  - hex      : same color as 6-digit hex, e.g. "#7c3aed"
 *  - alpha(a) : same color with opacity, e.g. alpha(0.1) -> "rgba(124, 58, 237, 0.1)"
 */
export function getCompanyColor(companyId) {
    const rgb = COMPANY_RGB[companyId] ?? FALLBACK_RGB;
    const [r, g, b] = rgb;
    return {
        main: `rgb(${r}, ${g}, ${b})`,
        hex: toHex(rgb),
        alpha: (a) => `rgba(${r}, ${g}, ${b}, ${a})`,
    };
}