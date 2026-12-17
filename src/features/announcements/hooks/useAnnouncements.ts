/**
 * useAnnouncements.ts
 * ----------------------------------------------------------------------------
 * Loads the announcements from the Employee Connect API.
 * Returns: { items, isLoading, error }
 * ----------------------------------------------------------------------------
 */

import { useEffect, useState } from "react";
import { AnnouncementItem, fetchAnnouncements } from "../services/announcementsService";

export function useAnnouncements() {
    const [items, setItems] = useState<AnnouncementItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        fetchAnnouncements(controller.signal)
            .then((data) => {
                if (!controller.signal.aborted) setItems(data);
            })
            .catch((err) => {
                if (controller.signal.aborted || err?.name === "AbortError") return;
                console.error("Failed to load announcements:", err);
                setError("Could not load announcements.");
            })
            .finally(() => {
                if (!controller.signal.aborted) setIsLoading(false);
            });

        return () => {
            controller.abort();
        };
    }, []);

    return { items, isLoading, error };
}
