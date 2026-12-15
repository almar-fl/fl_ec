import { useEffect } from "react";
import { APP_CONFIG } from "@/config/app.config";

/**
 * Sets the browser tab title, e.g. "Birthdays | Employee Connect".
 * Restores the previous title when the component unmounts.
 *
 * @param {string} title - Page title. If empty, only the app name is shown.
 */
export function usePageTitle(title) {
    useEffect(() => {
        const previousTitle = document.title;
        document.title = title ? `${title} | ${APP_CONFIG.name}` : APP_CONFIG.name;

        // Cleanup: put the old title back
        return () => {
            document.title = previousTitle;
        };
    }, [title]);
}