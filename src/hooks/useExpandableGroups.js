import { useCallback, useState } from "react";

/**
 * Tracks which expandable groups (e.g. "HR Services") are open.
 * Everything starts collapsed unless `initial` says otherwise.
 *
 * @param {Object} initial - Initial state, e.g. { hr: true }.
 * @returns {{
 *   isOpen: (id: string) => boolean,
 *   toggle: (id: string) => void,
 *   open: (id: string) => void,
 *   openIds: string[]
 * }}
 */
export function useExpandableGroups(initial = {}) {
    const [openGroups, setOpenGroups] = useState(initial);

    // Flip a single group open/closed without touching the others
    const toggle = useCallback(
        (id) => setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] })),
        []
    );

    // Force a group open (does nothing if it already is)
    const open = useCallback(
        (id) =>
            setOpenGroups((prev) => (prev[id] ? prev : { ...prev, [id]: true })),
        []
    );

    const isOpen = useCallback((id) => !!openGroups[id], [openGroups]);

    // List of currently open group ids (used to re-measure the sliding bar)
    const openIds = Object.keys(openGroups)
        .filter((id) => openGroups[id])
        .sort();

    return { isOpen, toggle, open, openIds };
}