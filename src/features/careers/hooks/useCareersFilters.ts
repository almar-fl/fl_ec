/*
 * useCareersFilters.js
 * ------------------------------------------------------------------
 * Owns all filter state of the Careers page: the search text and the
 * three chip groups (department, job type, level).
 *
 * Returns:
 *  search / department / type / level   current values
 *  setSearch / setDepartment / setType / setLevel
 *  isFiltering     true if anything is filtered (page then shows ONE
 *                  "All Openings" list instead of Featured + More)
 *  filteredJobs    jobs matching everything
 *  featuredJobs    featured jobs (used when NOT filtering)
 *  moreJobs        non-featured jobs (used when NOT filtering)
 *  resultKey       changes whenever a filter changes; the page uses it
 *                  as a React `key` to replay the domino animation
 *  clearAll()      resets every filter
 *
 * To also search other fields (e.g. description), edit matchesSearch().
 * ------------------------------------------------------------------
 */

import { useCallback, useMemo, useState } from "react";
import {
    ALL_DEPARTMENTS,
    ALL_TYPES,
    ALL_LEVELS,
} from "../config/careers.config";

/* Does the job match the search text? (title, department, location) */
function matchesSearch(job, query) {
    if (!query) return true;
    const haystack = `${job.title} ${job.department} ${job.location}`.toLowerCase();
    return haystack.includes(query);
}

export function useCareersFilters(jobs) {
    const [search, setSearch] = useState("");
    const [department, setDepartment] = useState(ALL_DEPARTMENTS);
    const [type, setType] = useState(ALL_TYPES);
    const [level, setLevel] = useState(ALL_LEVELS);

    const query = search.trim().toLowerCase();

    const isFiltering =
        query !== "" ||
        department !== ALL_DEPARTMENTS ||
        type !== ALL_TYPES ||
        level !== ALL_LEVELS;

    /* ---------- Apply every filter ---------- */
    const filteredJobs = useMemo(
        () =>
            jobs.filter(
                (job) =>
                    matchesSearch(job, query) &&
                    (department === ALL_DEPARTMENTS || job.department === department) &&
                    (type === ALL_TYPES || job.type === type) &&
                    (level === ALL_LEVELS || job.level === level),
            ),
        [jobs, query, department, type, level],
    );

    /* ---------- Featured / more split (only used when not filtering) ---------- */
    const featuredJobs = useMemo(() => jobs.filter((j) => j.featured), [jobs]);
    const moreJobs = useMemo(() => jobs.filter((j) => !j.featured), [jobs]);

    const clearAll = useCallback(() => {
        setSearch("");
        setDepartment(ALL_DEPARTMENTS);
        setType(ALL_TYPES);
        setLevel(ALL_LEVELS);
    }, []);

    return {
        search,
        department,
        type,
        level,
        setSearch,
        setDepartment,
        setType,
        setLevel,
        isFiltering,
        filteredJobs,
        featuredJobs,
        moreJobs,
        resultKey: `${query}|${department}|${type}|${level}`,
        clearAll,
    };
}