/**
 * useAnnouncementFilters.js
 * ----------------------------------------------------------------------------
 * Search text state and the resulting filtered list.
 * To search more fields, edit the condition inside the filter below.
 * ----------------------------------------------------------------------------
 */

import { useMemo, useState } from "react";

export function useAnnouncementFilters(items) {
    const [query, setQuery] = useState("");

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return items;
        return items.filter(
            (item) =>
                (item.title ?? "").toLowerCase().includes(q) ||
                (item.body ?? "").toLowerCase().includes(q),
        );
    }, [items, query]);

    return { query, setQuery, filtered };
}