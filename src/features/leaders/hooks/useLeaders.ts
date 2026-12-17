/**
 * useLeaders.ts
 * ----------------------------------------------------------------------------
 * Loads the featured leaders from the Employee Connect API (/api/ourleaders).
 * Returns: { leaders, isLoading, error }
 * ----------------------------------------------------------------------------
 */

import { useEffect, useState } from "react";
import { fetchLeaders, LeaderItem } from "../services/leadersService";

export function useLeaders() {
    const [leaders, setLeaders] = useState<LeaderItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        fetchLeaders(controller.signal)
            .then((data) => {
                if (!controller.signal.aborted) setLeaders(data);
            })
            .catch((err) => {
                if (controller.signal.aborted || err?.name === "AbortError") return;
                console.error("Failed to load leaders:", err);
                setError("Could not load leaders.");
            })
            .finally(() => {
                if (!controller.signal.aborted) setIsLoading(false);
            });

        return () => {
            controller.abort();
        };
    }, []);

    return { leaders, isLoading, error };
}
