/**
 * departments.js
 * ---------------------------------------------------------------
 * PURPOSE: One place that decides which color a department uses.
 * Used by the list cards (avatar ring, NEW pill) AND the popups
 * (circle, box, icons, button), so they always match.
 *
 * TO CHANGE X, EDIT Y
 *  - A department's color -> change its tone name below
 *    (tone names live in config/tones.js)
 *  - A new department     -> add a line; unknown ones fall back to "brand"
 * ---------------------------------------------------------------
 */
const DEPARTMENT_TONES = {
    Design: "violet",
    Engineering: "blue",
    "Human Resources": "brand",
    HR: "brand",
    Sales: "orange",
    Analytics: "pink",
    Finance: "brand",
    Marketing: "brand",
};

/** Returns a tone NAME (e.g. "violet") for getTone(). */
export const getDepartmentTone = (department) => DEPARTMENT_TONES[department] ?? "brand";