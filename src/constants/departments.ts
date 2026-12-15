/**
 * departments.data.js
 * ----------------------------------------------------------------------------
 * The departments shared by Forms and Policies, with ONE color each.
 * Stat card numbers, chips, borders, badges, accordions and buttons all read
 * their color from here.
 *
 * TO CHANGE X, EDIT Y
 *   - A department's color  -> `color` below (6-digit hex)
 *   - Add a department      -> add an object here, then add its id to the
 *                              page's list (FORM_CATEGORIES / POLICY_CATEGORIES)
 * ----------------------------------------------------------------------------
 */

export const DEPARTMENTS = [
    { id: "HR", label: "HR", color: "#10b981" },
    { id: "Finance", label: "Finance", color: "#f97316" },
    { id: "IT", label: "IT", color: "#06b6d4" },
    { id: "Legal", label: "Legal", color: "#f59e0b" },
    { id: "Operations", label: "Operations", color: "#ef4444" },
];

const FALLBACK_COLOR = "#6b7280";

// Department id -> color, e.g. getDepartmentColor("Finance") -> "#f97316"
export const getDepartmentColor = (departmentId) =>
    DEPARTMENTS.find((department) => department.id === departmentId)?.color ?? FALLBACK_COLOR;

// Pick departments in the order a page wants, e.g. pickDepartments(["HR", "IT"])
export const pickDepartments = (ids) =>
    ids.map((id) => DEPARTMENTS.find((department) => department.id === id)).filter(Boolean);