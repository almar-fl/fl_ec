/**
 * useAnnouncement.ts
 * ----------------------------------------------------------------------------
 * Loads ONE announcement by id from the Employee Connect API.
 * Returns: { item, isLoading, error }   (item is null when not found)
 * ----------------------------------------------------------------------------
 */

import { useEffect, useState } from "react";
import {
    AnnouncementItem,
    fetchAnnouncementById,
    markAnnouncementAsRead,
} from "../services/announcementsService";

interface AnnouncementState {
    loadedId: string | null;
    item: AnnouncementItem | null;
    error: string | null;
}

export function useAnnouncement(id: string | undefined) {
    const [state, setState] = useState<AnnouncementState>({
        loadedId: null,
        item: null,
        error: null,
    });

    useEffect(() => {
        if (!id) return;

        const controller = new AbortController();

        fetchAnnouncementById(id, controller.signal)
            .then((data) => {
                if (controller.signal.aborted) return;
                if (data) markAnnouncementAsRead(data.id);
                setState({ loadedId: id, item: data, error: null });
            })
            .catch((err) => {
                if (controller.signal.aborted || err?.name === "AbortError") return;
                console.error("Failed to load announcement:", err);
                setState({
                    loadedId: id,
                    item: null,
                    error: "Could not load this announcement.",
                });
            });

        return () => {
            controller.abort();
        };
    }, [id]);

    if (!id) {
        return { item: null, isLoading: false, error: null };
    }

    const isLoading = state.loadedId !== id;
    return {
        item: isLoading ? null : state.item,
        isLoading,
        error: isLoading ? null : state.error,
    };
}
