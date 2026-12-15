/**
 * useDepartmentFilter.js
 * ----------------------------------------------------------------------------
 * Search text + department filter, shared by Forms and Policies.
 * Works with any list of items that have `title`, `description` and `category`.
 *
 * Usage:
 *   const { query, setQuery, category, setCategory, filtered, counts } =
 *       useDepartmentFilter(POLICIES);
 *
 * TO CHANGE X, EDIT Y
 *   - Which fields the search looks in -> the `haystack` line below
 * ----------------------------------------------------------------------------
 */

import { useMemo, useState } from "react";

export const ALL = "all";

export default function useDepartmentFilter(items) {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState(ALL);

    // Number of items per department (always counts ALL items, ignores filters)
    const counts = useMemo(() => {
        const result = {};
        items.forEach((item) => {
            result[item.category] = (result[item.category] ?? 0) + 1;
        });
        return result;
    }, [items]);

    const filtered = useMemo(() => {
        const text = query.trim().toLowerCase();
        return items.filter((item) => {
            const matchesCategory = category === ALL || item.category === category;
            const haystack = `${item.title} ${item.description} ${item.category}`.toLowerCase();
            return matchesCategory && (!text || haystack.includes(text));
        });
    }, [items, query, category]);

    return { query, setQuery, category, setCategory, filtered, counts };
}