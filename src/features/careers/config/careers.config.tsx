/*
 * careers.config.js
 * ------------------------------------------------------------------
 * Everything that is "settings" for the Careers page: department /
 * level / job-type colors, filter lists and the hiring-banner stats.
 *
 * To change a department color  -> edit DEPARTMENTS below.
 * To add a department           -> add one entry in DEPARTMENTS.
 * To change level / type colors -> edit LEVELS / JOB_TYPES.
 * To change the banner numbers  -> edit HIRING_STATS.
 *
 * Colors are returned as plain values and used as INLINE STYLES
 * (not Tailwind classes), so they always work.
 * ------------------------------------------------------------------
 */

/* ---------- Color helper ---------- */

/**
 * Builds every shade the page needs from one [r, g, b] color.
 *  main     solid color (bars, buttons, active chips)
 *  text     color for text on white (same as main here)
 *  soft     very light tint (icon boxes, tag backgrounds)
 *  border   light outline for tags
 *  gradient top bar of a card / header of the pop-up
 *  alpha(a) the same color with any opacity
 */
function makeAccent([r, g, b]) {
    const alpha = (a) => `rgba(${r}, ${g}, ${b}, ${a})`;
    const toHex = (n) => n.toString(16).padStart(2, "0");
    return {
        main: `rgb(${r}, ${g}, ${b})`,
        hex: `#${toHex(r)}${toHex(g)}${toHex(b)}`, // 6-digit hex, used by <FilterChips>
        text: `rgb(${r}, ${g}, ${b})`,
        soft: alpha(0.1),
        border: alpha(0.25),
        gradient: `linear-gradient(90deg, rgb(${r}, ${g}, ${b}), ${alpha(0.45)})`,
        headerGradient: `linear-gradient(135deg, rgb(${r}, ${g}, ${b}), ${alpha(0.8)})`,
        alpha,
    };
}

/* ---------- Page accent (the blue of the Careers menu) ---------- */
export const CAREERS_ACCENT = makeAccent([59, 130, 246]);

/* Neutral colors used by "All ..." chips and the location tag */
export const NEUTRAL_ACCENT = makeAccent([100, 116, 139]);
export const ALL_CHIP_COLOR = "#4b5563"; // dark gray for "All Types" / "All Levels"

/* ---------- Departments (also drive the card + pop-up theme) ---------- */
export const DEPARTMENTS = {
    Design: makeAccent([245, 158, 11]),
    Engineering: makeAccent([6, 182, 212]),
    Finance: makeAccent([249, 115, 22]),
    "Human Resources": makeAccent([16, 185, 129]),
    Marketing: makeAccent([236, 72, 153]),
    Product: makeAccent([168, 85, 247]),
    Technology: makeAccent([14, 165, 233]),
};

/* ---------- Job types ---------- */
export const JOB_TYPES = {
    "Full-Time": makeAccent([16, 185, 129]),
    "Part-Time": makeAccent([99, 102, 241]),
    Remote: makeAccent([6, 182, 212]),
    Contract: makeAccent([139, 92, 246]),
};

/* ---------- Experience levels ---------- */
export const LEVELS = {
    Entry: makeAccent([100, 116, 139]),
    Mid: makeAccent([245, 158, 11]),
    Senior: makeAccent([16, 185, 129]),
    Lead: makeAccent([139, 92, 246]),
    Manager: makeAccent([236, 72, 153]),
};

/* ---------- Filter lists (order = order of the chips) ---------- */
export const ALL_DEPARTMENTS = "All";
export const ALL_TYPES = "All Types";
export const ALL_LEVELS = "All Levels";

/* ---------- Chip options for <FilterChips> ----------
 * Shape: { id, label, color }. The id is what the filter compares against.
 * To change a chip color -> edit DEPARTMENTS / JOB_TYPES / LEVELS above. */
const toChips = (map: Record<string, any>) =>
    Object.entries(map).map(([name, accent]) => ({
        id: name,
        label: name,
        color: accent.hex,
    }));

export const DEPARTMENT_CHIPS = [ALL_DEPARTMENTS, ...Object.keys(DEPARTMENTS)].map(
    (name) => ({ id: name, label: name, color: CAREERS_ACCENT.hex }),
);
export const TYPE_CHIPS = [
    { id: ALL_TYPES, label: ALL_TYPES, color: ALL_CHIP_COLOR },
    ...toChips(JOB_TYPES),
];
export const LEVEL_CHIPS = [
    { id: ALL_LEVELS, label: ALL_LEVELS, color: ALL_CHIP_COLOR },
    ...toChips(LEVELS),
];

/* ---------- Hiring banner ("We're Hiring!") ---------- */
export const HIRING_STATS = {
    departments: "7 Departments",
    employees: "200+ Employees",
};