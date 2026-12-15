/*
 * careers.utils.js
 * ------------------------------------------------------------------
 * Small helpers shared by the Careers components.
 *
 * To change the dotted pattern on the banner / pop-up header -> edit DOT_PATTERN.
 * To change what happens when a department/type/level has no color
 *   defined                                                  -> edit getJobAccents.
 * ------------------------------------------------------------------
 */

import {
    DEPARTMENTS,
    JOB_TYPES,
    LEVELS,
    CAREERS_ACCENT,
    NEUTRAL_ACCENT,
} from "../config/careers.config";

/* ---------- Dotted pattern (banner + pop-up header) ---------- */
export const DOT_PATTERN = {
    backgroundImage:
        "radial-gradient(rgba(255, 255, 255, 0.18) 1.2px, transparent 1.4px)",
    backgroundSize: "20px 20px",
};

/* ---------- Colors of one job ----------
   Returns the department / type / level color sets of a job.
   Falls back to a neutral color if the value is not in careers.config.js. */
export function getJobAccents(job) {
    return {
        department: DEPARTMENTS[job.department] ?? CAREERS_ACCENT,
        type: JOB_TYPES[job.type] ?? NEUTRAL_ACCENT,
        level: LEVELS[job.level] ?? NEUTRAL_ACCENT,
    };
}

/* ---------- "1 position" / "3 positions" ---------- */
export function pluralize(count, word) {
    return `${count} ${word}${count === 1 ? "" : "s"}`;
}