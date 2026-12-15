/*
 * CareersFilters.jsx
 * ------------------------------------------------------------------
 * Search box + three chip groups (department | job type | level) +
 * the "N positions found" text.
 *
 * The search box is the shared <SearchInput> (src/components/forms).
 * It only collects text; the filtering itself happens in
 * hooks/useCareersFilters.js (matchesSearch).
 *
 * The chips are the shared <FilterChipGroups> / <FilterChips>
 * (src/components/forms). Their colors come from the chip lists in
 * careers.config.js (DEPARTMENT_CHIPS, TYPE_CHIPS, LEVEL_CHIPS).
 *
 * To change the search placeholder           -> edit SEARCH_PLACEHOLDER below.
 * To search more fields (e.g. description)   -> edit matchesSearch() in
 *                                               hooks/useCareersFilters.js.
 * To change the search box look              -> edit SearchInput.jsx.
 * To add/remove chips or change their colors -> edit careers.config.js.
 * To change the chip look                    -> edit FilterChips.jsx.
 * ------------------------------------------------------------------
 */

import SearchInput from "@/components/forms/SearchInput";
import FilterChipGroups from "@/components/forms/FilterChipGroups";
import {
    DEPARTMENT_CHIPS,
    TYPE_CHIPS,
    LEVEL_CHIPS,
} from "../config/careers.config";
import { pluralize } from "../utils/careers.utils";

/* ---------- Settings ---------- */
const SEARCH_PLACEHOLDER = "Search by title, department, or location...";

export default function CareersFilters({
    search,
    onSearchChange,
    department,
    onDepartmentChange,
    type,
    onTypeChange,
    level,
    onLevelChange,
    resultCount,
}) {
    /* One entry per group; every key except `id` goes straight to <FilterChips> */
    const groups = [
        {
            id: "department",
            options: DEPARTMENT_CHIPS,
            value: department,
            onChange: onDepartmentChange,
            ariaLabel: "Filter by department",
        },
        {
            id: "type",
            options: TYPE_CHIPS,
            value: type,
            onChange: onTypeChange,
            ariaLabel: "Filter by job type",
        },
        {
            id: "level",
            options: LEVEL_CHIPS,
            value: level,
            onChange: onLevelChange,
            ariaLabel: "Filter by level",
        },
    ];

    return (
        <section className="flex flex-col gap-4">
            {/* ---------- Search box ---------- */}
            <SearchInput
                value={search}
                onChange={onSearchChange}
                placeholder={SEARCH_PLACEHOLDER}
            />

            {/* ---------- Chip groups ---------- */}
            <FilterChipGroups groups={groups} />

            {/* ---------- Result count ---------- */}
            <p className="text-xs text-slate-500">
                {pluralize(resultCount, "position")} found
            </p>
        </section>
    );
}