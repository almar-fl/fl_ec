/**
 * useAnnouncements.js
 * ----------------------------------------------------------------------------
 * Loads the announcements.
 * Returns: { items, isLoading, error }
 * ----------------------------------------------------------------------------
 */

import { useEffect, useState } from "react";
import { fetchAnnouncements } from "../services/announcementsService";

export function useAnnouncements() {
    const [items, setItems] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let cancelled = false;

        fetchAnnouncements()
            .then((data) => !cancelled && setItems(data))
            .catch(() => !cancelled && setError("Could not load announcements."))
            .finally(() => !cancelled && setIsLoading(false));

        return () => {
            cancelled = true;
        };
    }, []);

    return { items, isLoading, error };
}