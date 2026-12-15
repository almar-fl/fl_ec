/**
 * useAnnouncement.js
 * ----------------------------------------------------------------------------
 * Loads ONE announcement by id (for the detail page).
 * Returns: { item, isLoading, error }   (item is null when not found)
 * ----------------------------------------------------------------------------
 */

import { useEffect, useState } from "react";
import { fetchAnnouncementById } from "../services/announcementsService";

export function useAnnouncement(id) {
    const [item, setItem] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let cancelled = false;
        setIsLoading(true);
        setError(null);

        fetchAnnouncementById(id)
            .then((data) => !cancelled && setItem(data))
            .catch(() => !cancelled && setError("Could not load this announcement."))
            .finally(() => !cancelled && setIsLoading(false));

        return () => {
            cancelled = true;
        };
    }, [id]);

    return { item, isLoading, error };
}