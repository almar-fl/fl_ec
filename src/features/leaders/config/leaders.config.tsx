/*
 * leaders.config.js
 * ------------------------------------------------------------------
 * Settings for the Our Leaders page: department colors, the two
 * groups (tiers) and the filter chips.
 *
 * To change a department color -> edit DEPARTMENTS below.
 * To add a department          -> add one entry in DEPARTMENTS (it
 *                                 becomes a filter chip automatically).
 * To rename / reorder groups   -> edit TIERS below.
 *
 * Colors are used as INLINE STYLES (not Tailwind classes).
 * ------------------------------------------------------------------
 */

/* ---------- Color helper ----------
 * Builds every shade from one [r, g, b]:
 *  main / text   solid color
 *  soft          very light tint (tags, icon circles)
 *  border        light outline
 *  gradient      top bar of a card
 *  headerGradient  header of the pop-up
 *  alpha(a)      same color with any opacity */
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

/* ---------- Page accent (the orange of the Our Leaders menu) ---------- */
export const LEADERS_ACCENT = makeAccent([245, 158, 11]);

/* Neutral gray (used if a leader's department has no color) */
export const NEUTRAL_ACCENT = makeAccent([100, 116, 139]);

/* ---------- Departments (also drive the card + pop-up theme) ---------- */
export const DEPARTMENTS = {
    Executive: makeAccent([5, 150, 105]),
    Technology: makeAccent([14, 165, 233]),
    "Human Resources": makeAccent([16, 185, 129]),
    Finance: makeAccent([249, 115, 22]),
    Marketing: makeAccent([236, 72, 153]),
    Engineering: makeAccent([6, 182, 212]),
    Product: makeAccent([168, 85, 247]),
};

/* ---------- Org chart settings ----------
 * To change the connector lines  -> lineColor / lineWidth / stemHeight.
 * To space the cards further apart -> siblingGap (px between neighbours).
 * To make the elbows rounder / sharper -> cornerRadius.
 * To change the card sizes       -> nodeWidth / rootWidth, avatarSize / rootAvatarSize. */
export const ORG_CHART = {
    lineColor: "#a7f3d0", // light mint
    lineWidth: 2, // px
    stemHeight: 28, // px: vertical piece above and below each horizontal bar
    siblingGap: 24, // px between cards on the same level
    cornerRadius: 14, // px: rounded elbows
    nodeWidth: 176, // px: normal card
    rootWidth: 220, // px: top card (the CEO)
    avatarSize: 60, // px
    rootAvatarSize: 80, // px
    flatNodeHeight: 196, // px: card height when everyone is on one row (equal heights)
    showDepartmentTag: false, // true = show the department tag (e.g. "Executive") on each card
};